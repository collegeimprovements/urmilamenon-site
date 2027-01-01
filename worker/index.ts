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

  // Reject filled traps from current and cached forms without reporting a send.
  if (str(body.enquiry_check) || str(body.company_website)) {
    return json({error: "Your enquiry wasn’t sent. Please refresh, fill in the form manually or email hello@urmilamenon.com."}, 400);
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
 * Static assets answer a Range request with 200 and the whole file, never 206.
 * Safari needs byte ranges to play video, and every browser needs them to seek
 * without downloading everything first. So the videos are routed through the
 * Worker (`/media/*.mp4` in run_worker_first, wrangler.jsonc), which reads the
 * file from the assets binding and returns only the bytes asked for.
 *
 * The assets binding doesn't say how long a file is, and a 206 has to. The
 * build writes the length of every video to /video-sizes.json
 * (client/approved/build.mjs), read here once per isolate. A video that isn't
 * listed is served whole, as before.
 */
let videoSizes: Promise<Record<string, number>> | undefined;

function sizeOf(pathname: string, request: Request, env: Env): Promise<number | undefined> {
  videoSizes ??= env.ASSETS.fetch(new Request(new URL("/video-sizes.json", request.url)))
    .then(r => (r.ok ? (r.json() as Promise<Record<string, number>>) : {}))
    .catch(() => ({}));
  return videoSizes.then(sizes => sizes[pathname]);
}

function parseRange(header: string, size: number): { start: number; end: number } | "invalid" | null {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (!m[1] && !m[2])) return null; // several ranges or another unit: send the whole file
  if (!m[1]) {
    const suffix = Number(m[2]);
    return suffix > 0 ? { start: Math.max(size - suffix, 0), end: size - 1 } : "invalid";
  }
  const start = Number(m[1]);
  const end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return start < size && start <= end ? { start, end } : "invalid";
}

// The binding hands the file over 4 KB at a time. Reading it in 1 MB pieces keeps
// a seek to the end of a 23 MB reel to a couple of dozen reads instead of thousands.
const PIECE = 1 << 20;

/** The bytes from `start`, `length` long, without holding the file in memory. */
function slice(body: ReadableStream<Uint8Array>, start: number, length: number): ReadableStream<Uint8Array> {
  const reader = body.getReader({ mode: "byob" });
  let skip = start;
  let left = length;
  let scratch = new ArrayBuffer(PIECE);
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (skip > 0) {
        const want = Math.min(skip, PIECE);
        const { done, value } = await reader.readAtLeast(want, new Uint8Array(scratch, 0, want));
        if (!value || value.byteLength === 0) return controller.error(new Error("file shorter than expected"));
        skip -= value.byteLength;
        scratch = value.buffer as ArrayBuffer;
        if (done && skip > 0) return controller.error(new Error("file shorter than expected"));
      }
      const want = Math.min(left, PIECE);
      const { value } = await reader.readAtLeast(want, new Uint8Array(want));
      if (!value || value.byteLength < want) return controller.error(new Error("file shorter than expected"));
      left -= value.byteLength;
      controller.enqueue(value);
      if (left === 0) {
        controller.close();
        await reader.cancel();
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

async function handleVideo(request: Request, env: Env, pathname: string): Promise<Response> {
  const rangeHeader = request.headers.get("Range");
  const size = request.method === "GET" && rangeHeader ? await sizeOf(pathname, request, env) : undefined;
  if (!rangeHeader || !size) {
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    if (size !== undefined || !rangeHeader) headers.set("Accept-Ranges", "bytes");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }

  // Ask for the file itself: no Range, and no validators that could turn the answer into a 304.
  const asset = await env.ASSETS.fetch(new Request(request.url));
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const ifRange = request.headers.get("If-Range");
  const range =
    asset.status === 200 && asset.body && !asset.headers.get("Content-Encoding") && (!ifRange || ifRange === asset.headers.get("ETag"))
      ? parseRange(rangeHeader, size)
      : null;

  if (range === null) {
    return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
  }
  if (range === "invalid") {
    await asset.body?.cancel();
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }

  const length = range.end - range.start + 1;
  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
  headers.set("Content-Length", String(length));
  // FixedLengthStream makes the runtime send Content-Length instead of chunking.
  const fixed = new FixedLengthStream(length);
  const bytes = length === size ? asset.body! : slice(asset.body!, range.start, length);
  bytes.pipeTo(fixed.writable).catch(() => {});
  return new Response(fixed.readable, { status: 206, headers });
}

const redirects = new Map([
  ["/keynotes/human-agency-in-the-age-of-ai", "/keynotes/the-misfit-advantage"],
  ["/about", "/#about"],
  ["/contact", "/#contact"],
  ["/media/WhatsAppVideo2026-07-05at10.30.53AM_0db8b2de.mp4", "/media/bookazine-launch.mp4"],
  ["/media/WhatsAppVideo2026-07-05at10.32.47AM_cd0f58d9.mp4", "/media/hong-kong-academy.mp4"],
]);

async function route(request: Request, env: Env, url: URL): Promise<Response> {
  const production = ["urmilamenon.com", "www.urmilamenon.com"].includes(url.hostname);
  const redirect = production && (url.protocol !== "https:" || url.host !== "urmilamenon.com");
  const alias = redirects.get(url.pathname.replace(/\/$/, ""));
  if (redirect || alias) {
    const target = new URL(url);
    if (production) {
      target.protocol = "https:";
      target.host = "urmilamenon.com";
      target.port = "";
    }
    if (alias) {
      const [path, anchor] = alias.split("#");
      target.pathname = path;
      target.hash = anchor || "";
    }
    return Response.redirect(target.href, 308);
  }
  if (url.pathname === "/api/contact") return handleContact(request, env);
  if (url.pathname.startsWith("/media/") && url.pathname.endsWith(".mp4")) {
    return handleVideo(request, env, url.pathname);
  }
  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const response = await route(request, env, url);
    const result = new Response(response.body, response);
    if (url.protocol === "https:") result.headers.set("Strict-Transport-Security", "max-age=31536000");
    result.headers.set("X-Content-Type-Options", "nosniff");
    result.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    result.headers.set("X-Frame-Options", "SAMEORIGIN");
    result.headers.set("Content-Security-Policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'self'");
    result.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    return result;
  },
};
