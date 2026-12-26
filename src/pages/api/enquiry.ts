import type { APIRoute } from "astro";
import { getSecret } from "astro:env/server";
import { normalise, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { site } from "@/lib/site";

/**
 * POST /api/enquiry
 *
 * Validates a buyer enquiry and delivers it through every channel that is
 * configured in the environment:
 *   - Email via Resend  (RESEND_API_KEY + ENQUIRY_TO_EMAIL [+ ENQUIRY_FROM_EMAIL])
 *   - JSON webhook      (ENQUIRY_WEBHOOK_URL + ENQUIRY_WEBHOOK_SECRET). For Milas: the leads sheet's own script
 *     (scripts/leads-sheet.gs), which adds the row and sends the email.
 *
 * Success is only reported when at least one channel actually accepted the
 * enquiry. If nothing is configured the API says so (503) rather than
 * pretending the message was sent.
 */

/** Runs on the server for every request; every other route is prerendered. */
export const prerender = false;

const json = (body: unknown, init?: ResponseInit) => Response.json(body, init);

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const hits = new Map<string, number[]>();

/**
 * Best-effort, per-instance limit on delivered enquiries per IP. Only
 * successful deliveries count, so a buyer retrying after an outage is
 * never locked out.
 */
function recentHits(ip: string): number[] {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  hits.set(ip, recent);
  return recent;
}

function rateLimited(ip: string): boolean {
  return recentHits(ip).length >= RATE_LIMIT.max;
}

function recordHit(ip: string): void {
  const now = Date.now();
  recentHits(ip).push(now);
  if (hits.size > 5000) {
    // Keep memory bounded on long-running servers.
    for (const [key, times] of hits) if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(key);
  }
}

function makeReference(): string {
  const d = new Date();
  const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(6, "0").slice(-6);
  return `MG-${ymd}-${rand}`;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const ROWS: [keyof EnquiryInput, string][] = [
  ["fullName", "Full name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["country", "Country"],
  ["product", "Product required"],
  ["message", "Additional requirements"],
];

function emailBodies(e: EnquiryInput, reference: string, receivedAt: string) {
  const rows = ROWS.map(([k, label]) => [label, e[k] || "-"] as const);
  const text = [
    `New business enquiry ${reference}`,
    `Received: ${receivedAt}`,
    `Form: ${e.source}`,
    "",
    ...rows.map(([l, v]) => `${l}: ${v}`),
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#FAFAF7;font-family:Arial,Helvetica,sans-serif;color:#202622">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e3e6e1;border-radius:12px;overflow:hidden">
<tr><td style="background:#E3F2E8;padding:22px 28px;color:#103D2D">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#176B48">New business enquiry</div>
<div style="font-size:20px;font-weight:bold;margin-top:6px">${esc(e.product)}</div>
<div style="font-size:13px;margin-top:6px;opacity:.8">${esc(reference)} · ${esc(receivedAt)}</div>
</td></tr>
<tr><td style="padding:8px 28px 24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows
  .map(
    ([l, v]) =>
      `<tr><td style="padding:12px 0;border-bottom:1px solid #eef0ec;font-size:13px;color:#56615b;width:38%;vertical-align:top">${esc(l)}</td><td style="padding:12px 0;border-bottom:1px solid #eef0ec;font-size:15px;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("")}
</table>
<p style="font-size:13px;color:#56615b;margin-top:18px">Reply to this email to respond directly to ${esc(e.fullName)}.</p>
</td></tr></table></body></html>`;

  return { text, html };
}

async function sendViaResend(e: EnquiryInput, reference: string, receivedAt: string): Promise<void> {
  const apiKey = getSecret("RESEND_API_KEY")!;
  const to = getSecret("ENQUIRY_TO_EMAIL")!.split(",").map((s) => s.trim()).filter(Boolean);
  const from = getSecret("ENQUIRY_FROM_EMAIL")?.trim() || "Milas Global Website <onboarding@resend.dev>";
  const { text, html } = emailBodies(e, reference, receivedAt);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: e.email,
      subject: `Enquiry: ${e.product.slice(0, 80)} (${e.country}) [${reference}]`,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

async function sendViaWebhook(e: EnquiryInput, reference: string, receivedAt: string): Promise<void> {
  const url = getSecret("ENQUIRY_WEBHOOK_URL")!.trim();
  const isAppsScript = new URL(url).hostname === "script.google.com";
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = getSecret("ENQUIRY_WEBHOOK_SECRET")?.trim();
  if (secret) headers["X-Webhook-Secret"] = secret;
  const { website: _hp, ...data } = e;
  const res = await fetch(url, {
    method: "POST",
    headers,
    // Google Apps Script cannot read request headers, so its secret travels in the body.
    body: JSON.stringify({ reference, receivedAt, site: site.url, ...data, ...(secret && isAppsScript ? { secret } : {}) }),
    // A sheet that has not been used for a while takes several seconds to wake up.
    signal: AbortSignal.timeout(25_000),
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  // Apps Script answers 200 even when it fails, so only its own { ok: true } counts as delivered.
  if (isAppsScript) {
    const answer = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; warning?: string } | null;
    if (answer?.ok !== true) throw new Error(`Leads sheet did not accept it: ${answer?.error ?? "unexpected answer"}`);
    if (answer.warning) console.error(`[enquiry] ${reference}: ${answer.warning}`);
  }
}

export const POST: APIRoute = async ({ request: req, clientAddress }) => {
  // Reject cross-site form posts.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json({ ok: false, error: "Forbidden." }, { status: 403 });
    } catch {
      return json({ ok: false, error: "Forbidden." }, { status: 403 });
    }
  }

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Your enquiry is too long. Please shorten it." }, { status: 413 });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (!raw || typeof raw !== "object") {
    return json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const enquiry = normalise(raw as Record<string, unknown>);

  // Honeypot filled: answer like a success so bots learn nothing, but deliver nothing.
  if (enquiry.website) {
    return json({ ok: true, reference: makeReference() });
  }

  const fields = enquiry.source === "quick" ? (["product", "fullName", "phone", "email", "country"] as const) : undefined;
  const errors = validateEnquiry(enquiry, fields);
  if (Object.keys(errors).length) {
    return json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  // The visitor's address as the host reports it (Cloudflare, Vercel or the Node server).
  const ip = clientAddress;
  if (rateLimited(ip)) {
    return json(
      { ok: false, error: "You've sent several enquiries in a short time. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const channels: { name: string; send: typeof sendViaResend }[] = [];
  if (getSecret("RESEND_API_KEY") && getSecret("ENQUIRY_TO_EMAIL")) channels.push({ name: "email", send: sendViaResend });
  if (getSecret("ENQUIRY_WEBHOOK_URL")) channels.push({ name: "webhook", send: sendViaWebhook });

  if (!channels.length) {
    console.error("[enquiry] No delivery channel configured. Set RESEND_API_KEY + ENQUIRY_TO_EMAIL or ENQUIRY_WEBHOOK_URL.");
    return json(
      {
        ok: false,
        error: "Our enquiry service is temporarily unavailable, so your enquiry was not sent. Please try again later.",
      },
      { status: 503 },
    );
  }

  const reference = makeReference();
  const receivedAt = new Date().toISOString();
  const results = await Promise.allSettled(channels.map((c) => c.send(enquiry, reference, receivedAt)));

  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[enquiry] ${channels[i].name} delivery failed for ${reference}:`, r.reason);
  });

  if (!results.some((r) => r.status === "fulfilled")) {
    return json(
      { ok: false, error: "We couldn't deliver your enquiry just now. Please try again in a few minutes." },
      { status: 502 },
    );
  }

  recordHit(ip);
  return json({ ok: true, reference });
};

export const GET: APIRoute = () =>
  json({ ok: false, error: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
