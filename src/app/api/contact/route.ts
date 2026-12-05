import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PROFILE } from "@/data/profile";

/**
 * Contact form endpoint — delivers every inquiry to Sana's Gmail.
 *
 * Primary: Nodemailer + Gmail SMTP. Set on your host (Vercel → Settings → Environment Variables)
 * and in .env.local for local development:
 *   GMAIL_USER          sana.lashari03@gmail.com
 *   GMAIL_APP_PASSWORD  16-character Google App Password (NOT your normal Gmail password)
 *                       Google Account → Security → 2-Step Verification ON → App passwords
 *   CONTACT_TO_EMAIL    where inquiries arrive (defaults to GMAIL_USER)
 *   CONTACT_AUTO_REPLY  "false" to turn off the thank-you email sent to the client (on by default)
 *
 * Optional alternative: RESEND_API_KEY (+ CONTACT_FROM_EMAIL) if you prefer Resend.
 * With neither configured the route answers 503 and the form falls back to FormSubmit.
 */

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SITE = PROFILE.siteUrl.replace(/^https?:\/\//, "");

// Light in-memory rate limit: 3 messages per 10 minutes per IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 3;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

function row(label: string, value: string) {
  return `<tr><td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#6b7280;font-size:13px;width:130px;vertical-align:top">${label}</td><td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;font-size:14px">${value}</td></tr>`;
}

function inquiryHtml(d: { name: string; email: string; projectType: string; budget: string; message: string }) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
    <div style="background:#0b1417;padding:20px 24px">
      <p style="margin:0;color:#6ec4cc;font-size:12px;letter-spacing:2px;text-transform:uppercase">New project inquiry</p>
      <h2 style="margin:6px 0 0;color:#ffffff;font-size:20px">${escapeHtml(d.name)} — ${escapeHtml(d.projectType || "General")}</h2>
    </div>
    <table style="width:100%;border-collapse:collapse">
      ${row("Name", escapeHtml(d.name))}
      ${row("Email", `<a href="mailto:${escapeHtml(d.email)}" style="color:#127084">${escapeHtml(d.email)}</a>`)}
      ${row("Project type", escapeHtml(d.projectType || "—"))}
      ${row("Budget", escapeHtml(d.budget || "—"))}
    </table>
    <div style="padding:18px 24px">
      <p style="margin:0 0 8px;color:#6b7280;font-size:13px">Message</p>
      <p style="margin:0;color:#111827;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(d.message)}</p>
    </div>
    <p style="margin:0;padding:14px 24px;background:#f9fafb;color:#9ca3af;font-size:12px">Sent from the contact form on ${SITE} · Just press Reply to answer the client.</p>
  </div>`;
}

function autoReplyHtml(name: string) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#111827;font-size:14px;line-height:1.7">
    <p>Hi ${escapeHtml(name)},</p>
    <p>Thank you for reaching out — I've received your project details and will reply personally within 24 hours.</p>
    <p>If it's urgent, you can also message me on WhatsApp: <a href="https://wa.me/966592363362" style="color:#127084">+966 59 236 3362</a>.</p>
    <p>Best regards,<br/><strong>Sana Lashari</strong><br/>Full Stack Engineer &amp; AI Engineer<br/><a href="https://${SITE}" style="color:#127084">${SITE}</a></p>
  </div>`;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending anything.
  if (clean(body.company_website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100).replace(/[\r\n]+/g, " ");
  const email = clean(body.email, 200);
  const projectType = clean(body.projectType, 100).replace(/[\r\n]+/g, " ");
  const budget = clean(body.budget, 50);
  const message = clean(body.message, 5000);

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 20) {
    return NextResponse.json(
      { error: "Please add your name, a valid email, and a few sentences about the project." },
      { status: 422 }
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages — please try again in a few minutes." }, { status: 429 });
  }

  const data = { name, email, projectType, budget, message };
  const subject = `New inquiry: ${projectType || "General"} — ${name}`;
  const text = `Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\nBudget: ${budget}\n\n${message}`;

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const resendKey = process.env.RESEND_API_KEY;

  // 1) Nodemailer + Gmail SMTP
  if (gmailUser && gmailPass) {
    const to = process.env.CONTACT_TO_EMAIL || gmailUser;
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${gmailUser}>`,
        to,
        replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
        subject,
        text,
        html: inquiryHtml(data),
      });

      if (process.env.CONTACT_AUTO_REPLY !== "false") {
        // Thank-you email to the client; a failure here must not fail the request.
        await transporter
          .sendMail({
            from: `"Sana Lashari" <${gmailUser}>`,
            to: email,
            replyTo: to,
            subject: "Thanks for your message — Sana Lashari",
            text: `Hi ${name},\n\nThank you for reaching out — I've received your project details and will reply personally within 24 hours.\n\nWhatsApp: +966 59 236 3362\n\nBest regards,\nSana Lashari\nhttps://${SITE}`,
            html: autoReplyHtml(name),
          })
          .catch((err) => console.error("Auto-reply failed:", err));
      }
    } catch (err) {
      console.error("Gmail send failed:", err);
      return NextResponse.json({ error: "The message couldn't be sent right now." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  // 2) Resend (optional alternative)
  if (resendKey) {
    const to = process.env.CONTACT_TO_EMAIL || "sana.lashari03@gmail.com";
    const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], reply_to: email, subject, html: inquiryHtml(data), text }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    } catch (err) {
      console.error("Resend send failed:", err);
      return NextResponse.json({ error: "The message couldn't be sent right now." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  // 3) Nothing configured → the form falls back to FormSubmit in the browser.
  return NextResponse.json({ error: "The contact form isn't connected to email yet." }, { status: 503 });
}
