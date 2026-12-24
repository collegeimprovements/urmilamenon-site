import { EmailMessage } from "cloudflare:email";
import { createMimeMessage } from "mimetext";

interface Env {
  // send_email binding (Cloudflare Email Routing). Configured in wrangler.jsonc.
  SEB: { send(message: EmailMessage): Promise<void> };
  // Static assets binding (the built Vite site in ./dist).
  ASSETS: { fetch(request: Request): Promise<Response> };
}

// Contact form enquiries are delivered to Urmila's inbox.
const TO_ADDRESS = "urmilamenon.author@gmail.com";
// FROM must be an address on a domain with Email Routing enabled in this account.
const FROM_ADDRESS = "noreply@urmilamenon.com";
const FROM_NAME = "Urmila Menon Website";

const json = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

const esc = (s: string): string =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
  const name = str(body.name);
  const email = str(body.email);
  const organisation = str(body.organisation);
  const typeLabel = str(body.typeLabel) || str(body.type);
  const eventDate = str(body.eventDate);
  const message = str(body.message);

  // Honeypot: silently accept bots that fill a hidden field.
  if (str(body.company_website)) {
    return json({ ok: true });
  }

  if (!name || !email || !typeLabel) {
    return json(
      { error: "Please include your name, email, and type of engagement." },
      400
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }
  if (name.length > 200 || email.length > 254 || organisation.length > 300 || message.length > 5000) {
    return json({ error: "One of the fields is too long." }, 400);
  }

  const subject = `Speaking Enquiry — ${typeLabel} | ${organisation || name}`;

  const textBody = [
    "New enquiry from the urmilamenon.com contact form:",
    "",
    `Name:          ${name}`,
    `Organisation:  ${organisation || "—"}`,
    `Email:         ${email}`,
    `Type:          ${typeLabel}`,
    `Event Date:    ${eventDate || "—"}`,
    "",
    "Message:",
    message || "—",
    "",
    "—",
    "Sent automatically from the urmilamenon.com website contact form.",
    "Reply directly to this email to respond to the enquirer.",
  ].join("\n");

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#2d2d2d;font-size:15px;line-height:1.6;max-width:560px">
      <p style="margin:0 0 16px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#cc0000;font-weight:700">New Speaking Enquiry</p>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">
        <tr><td style="padding:6px 0;color:#888;width:130px">Name</td><td style="padding:6px 0;font-weight:600">${esc(name)}</td></tr>
        <tr><td style="padding:6px 0;color:#888">Organisation</td><td style="padding:6px 0">${esc(organisation) || "—"}</td></tr>
        <tr><td style="padding:6px 0;color:#888">Email</td><td style="padding:6px 0"><a href="mailto:${esc(email)}" style="color:#cc0000">${esc(email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#888">Type</td><td style="padding:6px 0">${esc(typeLabel)}</td></tr>
        <tr><td style="padding:6px 0;color:#888">Event Date</td><td style="padding:6px 0">${esc(eventDate) || "—"}</td></tr>
      </table>
      <div style="margin:18px 0 6px;color:#888">Message</div>
      <div style="white-space:pre-wrap;padding:14px 16px;background:#faf7f7;border-left:3px solid #cc0000;border-radius:4px">${esc(message) || "—"}</div>
      <p style="margin:22px 0 0;font-size:12px;color:#aaa">Sent from the urmilamenon.com website contact form. Reply to this email to respond directly to the enquirer.</p>
    </div>`;

  try {
    const msg = createMimeMessage();
    msg.setSender({ name: FROM_NAME, addr: FROM_ADDRESS });
    msg.setRecipient(TO_ADDRESS);
    // Reply-To lets Urmila reply straight to the enquirer. mimetext requires
    // mailbox format (Name <addr>), not a bare address — and must never block the send.
    const replyName = name.replace(/[<>"\r\n,;]/g, "").trim();
    try {
      msg.setHeader("Reply-To", replyName ? `${replyName} <${email}>` : `<${email}>`);
    } catch {
      /* non-fatal: send without Reply-To */
    }
    msg.setSubject(subject);
    msg.addMessage({ contentType: "text/plain", data: textBody });
    msg.addMessage({ contentType: "text/html", data: htmlBody });

    const emailMessage = new EmailMessage(FROM_ADDRESS, TO_ADDRESS, msg.asRaw());
    await env.SEB.send(emailMessage);
  } catch (err) {
    console.error("send_email failed:", err);
    return json({ error: "We couldn't send your enquiry right now. Please email hello@urmilamenon.com directly." }, 502);
  }

  return json({ ok: true });
}

/**
 * The site is a single-page app served from one index.html, so every route
 * inherits the home page's <title> and social card. WhatsApp, Instagram and
 * LinkedIn don't run JavaScript, which means a shared /community link would
 * preview as the generic site card.
 *
 * Fix: rewrite the head tags for /community on the way out. HTMLRewriter is a
 * streaming pass — no measurable latency, and the HTML is served from cache as
 * usual. /community must be listed in `run_worker_first` (wrangler.jsonc) for
 * the Worker to see the request at all.
 */
const COMMUNITY_META = {
  title: "Color Coded Community — Urmila Menon",
  description:
    "A community for women to become the author of their own life. Inspired by Color Coded by Urmila Menon. Join the waitlist for future gatherings.",
  url: "https://urmilamenon.com/community",
  image: "https://urmilamenon.com/og-card.jpg",
  imageWidth: "800",
  imageHeight: "418",
  imageAlt: "Urmila Menon, founder of Color Coded Community",
};

const PRIVATE_META = {
  ...COMMUNITY_META,
  title: "Color-Coded Conversations | Private Events in Hong Kong",
  url: "https://urmilamenon.com/color-coded-conversations",
  description: "Host an invitation-only storytelling experience with Urmila Menon for private clients or leadership teams. Explore the sold-out Harper’s BAZAAR collaboration at The Hari.",
  imageAlt: "Urmila Menon, host of Color-Coded Conversations",
};

const pages = new Map<string, typeof COMMUNITY_META>([
  ["/community", COMMUNITY_META],
  ["/color-coded-conversations", {
    ...PRIVATE_META, image: "https://urmilamenon.com/media/harpers-bazaar-the-hari.jpeg",
    imageWidth: "1400", imageHeight: "933", imageAlt: "Color-Coded Conversations at The Hari",
  }],
  ["/keynotes", {
    ...COMMUNITY_META, url: "https://urmilamenon.com/keynotes",
    title: "Leadership & AI Keynote Speaker Hong Kong | Urmila Menon", description: "Explore The Misfit Advantage and Leadership Communication in the Age of AI for conferences, executive teams and leadership programmes with Urmila Menon.", imageAlt: "Urmila Menon, speaker and author",
  }],
  ["/schools", {
    ...COMMUNITY_META, url: "https://urmilamenon.com/schools",
    title: "School Keynotes & Author Visits Hong Kong | Urmila Menon", description: "Compare student keynotes, Literacy Week visits, IB English and art workshops by age and duration with Hong Kong registered teacher and author Urmila Menon.", imageAlt: "Urmila Menon, speaker and author",
  }],
  ["/author", {
    ...COMMUNITY_META, url: "https://urmilamenon.com/author",
    title: "Color Coded by Urmila Menon | Author Talks & Festivals", description: "Explore Color Coded, invite author Urmila Menon to a literary festival or book an interactive session combining art, writing and storytelling.", imageAlt: "Urmila Menon, speaker and author",
  }],
]);

function withPageMeta(response: Response, meta: typeof COMMUNITY_META): Response {
  return new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", meta.url);
      },
    })
    .on("meta", {
      element(el) {
        const key = el.getAttribute("property") || el.getAttribute("name");
        if (!key) return;

        switch (key) {
          case "description":
          case "og:description":
          case "twitter:description":
            el.setAttribute("content", meta.description);
            break;
          case "og:title":
          case "twitter:title":
            el.setAttribute("content", meta.title);
            break;
          case "og:url":
            el.setAttribute("content", meta.url);
            break;
          case "og:image":
          case "twitter:image":
            el.setAttribute("content", meta.image);
            break;
          case "og:image:width":
            el.setAttribute("content", meta.imageWidth);
            break;
          case "og:image:height":
            el.setAttribute("content", meta.imageHeight);
            break;
          case "og:image:alt":
            el.setAttribute("content", meta.imageAlt);
            break;
        }
      },
    })
    .transform(response);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }

    const path = url.pathname.replace(/\/$/, "");
    const meta = pages.get(path);
    if (meta) {
      const response = await env.ASSETS.fetch(request);
      // Only rewrite the SPA shell — never a redirect or an error page.
      if (!response.headers.get("content-type")?.includes("text/html")) {
        return response;
      }
      return withPageMeta(response, meta);
    }

    // Everything else is served by static assets (see run_worker_first in wrangler.jsonc).
    return env.ASSETS.fetch(request);
  },
};
