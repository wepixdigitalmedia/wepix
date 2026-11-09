/**
 * POST /api/masterclass-paid  (Vercel function)
 *
 * Razorpay webhook for the fashion masterclass Payment Page (https://rzp.io/rzp/ondemand-masterclass).
 * On "payment.captured" it emails the buyer the webinar.gg series join link through Resend.
 *
 * Set in Vercel (Abdul adds these; never commit them):
 *   RAZORPAY_WEBHOOK_SECRET   the secret typed when creating the webhook in Razorpay
 *   RESEND_API_KEY            Resend API key with send access
 * Optional:
 *   MASTERCLASS_FROM_EMAIL    default "WePix Masterclass <masterclass@wepix.in>" (domain must be verified in Resend)
 *   MASTERCLASS_JOIN_LINK     default: the webinar.gg series link (always opens the next session)
 *   MASTERCLASS_AMOUNT_PAISE  default 29900 (₹299). Payments of any other amount are ignored, so other
 *                             Razorpay products on the same account never trigger this email.
 *
 * Safety: the Razorpay signature is checked on the raw body before anything else. Resend gets an
 * Idempotency-Key per payment id, so Razorpay's retries never send a second email.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const JOIN_LINK = process.env.MASTERCLASS_JOIN_LINK || "https://webinar.gg/webinar-page/cmvtenfr10si7s60yedpwv9jm";
const FROM = process.env.MASTERCLASS_FROM_EMAIL || "WePix Masterclass <masterclass@wepix.in>";
const AMOUNT = Number(process.env.MASTERCLASS_AMOUNT_PAISE || 29900);

type Notes = Record<string, string | undefined>;

function signatureOk(raw: string, signature: string, secret: string): boolean {
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

/** Payment Page form fields arrive as notes; key names depend on the field labels, so try the likely ones. */
function pick(notes: Notes, keys: string[]): string {
  for (const k of keys) if (notes[k]) return String(notes[k]).trim();
  return "";
}

function emailHtml(name: string): string {
  const hi = name ? `Hi ${escapeHtml(name.split(" ")[0])},` : "Hi,";
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:24px;background:#ffffff;color:#111111;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6">
<table role="presentation" width="100%" style="max-width:560px;margin:0 auto"><tr><td>
<p>${hi}</p>
<p>Thank you for booking the <strong>How to Build a Fashion Brand From Scratch</strong> masterclass with Abdul Navas.</p>
<p><strong>Your join link:</strong><br><a href="${JOIN_LINK}" style="color:#111111">${JOIN_LINK}</a></p>
<p>Open it at the next session time. The link always opens the next upcoming session.</p>
<table role="presentation" style="border-collapse:collapse;margin:16px 0">
<tr><td style="border:1px solid #111111;padding:8px 12px">Language</td><td style="border:1px solid #111111;padding:8px 12px">Tamil</td></tr>
<tr><td style="border:1px solid #111111;padding:8px 12px">Length</td><td style="border:1px solid #111111;padding:8px 12px">3 hours</td></tr>
</table>
<p>This link is for you only. Please don't share it.</p>
<p>Need help? Reply to this email or WhatsApp us on +91 93423 66970.</p>
<p>See you there,<br>Team WePix Digital Media</p>
</td></tr></table></body></html>`;
}

function emailText(name: string): string {
  const hi = name ? `Hi ${name.split(" ")[0]},` : "Hi,";
  return `${hi}

Thank you for booking the "How to Build a Fashion Brand From Scratch" masterclass with Abdul Navas.

Your join link: ${JOIN_LINK}

Open it at the next session time. The link always opens the next upcoming session.
Language: Tamil. Length: 3 hours.

This link is for you only. Please don't share it.
Need help? Reply to this email or WhatsApp us on +91 93423 66970.

See you there,
Team WePix Digital Media`;
}

export async function POST(request: Request): Promise<Response> {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const resendKey = process.env.RESEND_API_KEY;
  if (!secret || !resendKey) return new Response("Not configured", { status: 500 });

  const raw = await request.text();
  const signature = request.headers.get("x-razorpay-signature") || "";
  if (!signatureOk(raw, signature, secret)) return new Response("Bad signature", { status: 401 });

  let body: { event?: string; payload?: { payment?: { entity?: Record<string, unknown> } } };
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  if (body.event !== "payment.captured") return Response.json({ ok: true, ignored: body.event });
  const payment = body.payload?.payment?.entity;
  if (!payment) return Response.json({ ok: true, ignored: "no payment" });
  if (Number(payment.amount) !== AMOUNT) return Response.json({ ok: true, ignored: "other amount" });

  const notes = (payment.notes || {}) as Notes;
  const email = pick(notes, ["email", "email_address"]) || String(payment.email || "");
  const name = pick(notes, ["full_name", "name", "fullname"]);
  const paymentId = String(payment.id || "");
  if (!email) {
    console.error("masterclass-paid: no email", paymentId);
    return Response.json({ ok: false, error: "no email" });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `masterclass-${paymentId}`,
    },
    body: JSON.stringify({
      from: FROM,
      to: [email],
      reply_to: "support@wepix.in",
      subject: "Your join link: Fashion Brand Masterclass with Abdul",
      html: emailHtml(name),
      text: emailText(name),
    }),
  });

  if (!res.ok) {
    console.error("masterclass-paid: resend failed", paymentId, res.status, await res.text());
    // 500 makes Razorpay retry later; the idempotency key keeps it to one email.
    return new Response("Email failed", { status: 500 });
  }
  console.log("masterclass-paid: sent", paymentId);
  return Response.json({ ok: true, sent: true });
}
