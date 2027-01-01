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
  const message = [str(body.message), ...(["size", "venue", "budget", "discovery"] as const)
    .filter(k => str(body[k])).map(k => k + ": " + str(body[k]))].filter(Boolean).join("\n");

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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname === "/api/contact") return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
