import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  if (!transporter) {
    const port = Number(SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
}

export function mailConfigured() {
  return Boolean(getTransporter() && process.env.NOTIFY_EMAIL);
}

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );
}

export async function sendNotification(opts: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}) {
  const t = getTransporter();
  const to = process.env.NOTIFY_EMAIL;
  if (!t || !to) throw new Error("Email is not configured");
  await t.sendMail({
    from: `"Portfolio" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
    replyTo: opts.replyTo,
  });
}

/** Renders a simple key/value table for notification emails. */
export function detailsTable(rows: [string, string | undefined | null][]) {
  const body = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#71717a;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0">${escapeHtml(String(v))}</td></tr>`
    )
    .join("");
  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return {
    html: `<table style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${body}</table>`,
    text,
  };
}
