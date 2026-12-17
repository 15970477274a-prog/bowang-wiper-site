import { NextResponse } from "next/server";
import { Resend } from "resend";
import * as tls from "tls";

// Use environment variables only. Never hardcode credentials in source code.

interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
}

function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = parseInt(process.env.SMTP_PORT || "465", 10);
  return { host, port, user, pass };
}

// Minimal SMTP client over implicit TLS (port 465). Built on node:tls so no
// extra dependency is required; used as the primary transport when SMTP_* env
// vars are configured (Resend remains a fallback when RESEND_API_KEY is set).
function sendSmtpMail(
  config: SmtpConfig,
  mail: { from: string; fromName: string; to: string; subject: string; html: string; replyTo?: string }
): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const socket = tls.connect({
      host: config.host,
      port: config.port,
      servername: config.host,
      rejectUnauthorized: true,
    });
    socket.setEncoding("utf8");

    const lines: string[] = [];
    let buf = "";
    let error: Error | null = null;
    const waiters: Array<{ code: string; resolve: () => void; reject: (e: Error) => void }> = [];

    const drain = () => {
      while (waiters.length) {
        const w = waiters[0];
        const start = lines.findIndex((l) => l.startsWith(w.code + " ") || l.startsWith(w.code + "-"));
        if (start < 0) {
          if (error) { waiters.shift(); w.reject(error); continue; }
          break;
        }
        const term = lines.findIndex((l, i) => i >= start && l.startsWith(w.code + " "));
        if (term < 0) {
          if (error) { waiters.shift(); w.reject(error); continue; }
          break;
        }
        lines.splice(0, term + 1);
        waiters.shift();
        w.resolve();
      }
    };

    socket.on("data", (chunk: string) => {
      buf += chunk;
      let nl: number;
      while ((nl = buf.indexOf("\r\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 2);
        if (line) lines.push(line);
      }
      drain();
    });
    socket.on("error", (e: Error) => { error = e; drain(); });
    socket.on("close", () => { if (!error) error = new Error("SMTP connection closed unexpectedly"); drain(); });
    socket.setTimeout(30000, () => {
      if (!error) error = new Error("SMTP timeout");
      socket.destroy();
      drain();
    });

    const expect = (code: string): Promise<void> =>
      new Promise<void>((res, rej) => {
        waiters.push({ code, resolve: res, reject: rej });
        drain();
      });

    (async () => {
      try {
        await expect("220");
        socket.write(`EHLO ${config.host}\r\n`);
        await expect("250");
        socket.write("AUTH LOGIN\r\n");
        await expect("334");
        socket.write(Buffer.from(config.user, "utf8").toString("base64") + "\r\n");
        await expect("334");
        socket.write(Buffer.from(config.pass, "utf8").toString("base64") + "\r\n");
        await expect("235");
        socket.write(`MAIL FROM:<${mail.from}>\r\n`);
        await expect("250");
        socket.write(`RCPT TO:<${mail.to}>\r\n`);
        await expect("250");
        socket.write("DATA\r\n");
        await expect("354");

        const fromHeader = mail.fromName
          ? `From: =?UTF-8?B?${Buffer.from(mail.fromName, "utf8").toString("base64")}?= <${mail.from}>`
          : `From: ${mail.from}`;
        const headers = [
          fromHeader,
          `To: ${mail.to}`,
          `Subject: =?UTF-8?B?${Buffer.from(mail.subject, "utf8").toString("base64")}?=`,
          ...(mail.replyTo ? [`Reply-To: ${mail.replyTo}`] : []),
          "MIME-Version: 1.0",
          'Content-Type: text/html; charset="UTF-8"',
          "Content-Transfer-Encoding: base64",
        ].join("\r\n");

        const body = Buffer.from(mail.html, "utf8").toString("base64");
        const wrapped = (body.match(/.{1,76}/g) || []).join("\r\n");
        socket.write(headers + "\r\n\r\n" + wrapped + "\r\n.\r\n");
        await expect("250");
        socket.write("QUIT\r\n");
        await expect("221");
        resolve();
      } catch (e) {
        try { socket.end(); } catch (_) { /* ignore */ }
        reject(e instanceof Error ? e : new Error(String(e)));
      }
    })();
  });
}

async function sendInquiryEmail(opts: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<void> {
  const smtp = getSmtpConfig();
  if (smtp) {
    const from = process.env.SMTP_FROM || smtp.user;
    const fromName = process.env.SMTP_FROM_NAME || "Lelion Website";
    await sendSmtpMail(smtp, {
      from,
      fromName,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      replyTo: opts.replyTo,
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    await new Resend(apiKey).emails.send({
      from: "Lelion Website <onboarding@resend.dev>",
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
    });
    return;
  }

  throw new Error(
    "No email transport configured: set SMTP_HOST/SMTP_USER/SMTP_PASS (or RESEND_API_KEY)."
  );
}

const MAX_FIELD_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
// Simple in-memory rate limit: max 5 submissions per IP per 10 minutes.
// Note: on serverless platforms this is per-instance; pair with a real
// CAPTCHA (e.g. Cloudflare Turnstile) for production-grade protection.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, number[]>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    // Basic IP rate limiting
    if (isRateLimited(getClientIp(request))) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, company, whatsapp, quantity, product, sizes, destination, packaging, message, website, marketingConsent } = body;

    // Honeypot: bots fill hidden fields; real users never do.
    if (website) {
      return NextResponse.json({ success: true, message: "Inquiry received." }, { status: 200 });
    }

    // Server-side validation with length limits
    // The form asks for the four facts needed to quote: name, email, product and
    // quantity. The free-text message is now optional because the structured
    // fields carry the quote data.
    if (!name || !email || !product || !quantity) {
      return NextResponse.json(
        { error: "Name, email, product and estimated quantity are required." },
        { status: 400 }
      );
    }
    if (
      typeof name !== "string" || typeof email !== "string" ||
      typeof product !== "string" || typeof quantity !== "string" ||
      (message && typeof message !== "string") ||
      name.length > MAX_FIELD_LENGTH ||
      product.length > MAX_FIELD_LENGTH ||
      quantity.length > MAX_FIELD_LENGTH ||
      (company && company.length > MAX_FIELD_LENGTH) ||
      (whatsapp && whatsapp.length > MAX_FIELD_LENGTH) ||
      (sizes && sizes.length > MAX_FIELD_LENGTH) ||
      (destination && destination.length > MAX_FIELD_LENGTH) ||
      (packaging && packaging.length > MAX_FIELD_LENGTH) ||
      (message && message.length > MAX_MESSAGE_LENGTH)
    ) {
      return NextResponse.json({ error: "Invalid input length." }, { status: 400 });
    }

    // Marketing consent must be an explicit boolean; default false if absent.
    const consentOk = marketingConsent === true || marketingConsent === false;
    const consentGiven = marketingConsent === true;

    // Packaging is a fixed list in the form; anything else is dropped so the
    // notification always carries one of the four known options.
    const PACKAGING_OPTIONS = ["Standard export carton", "Private label (OEM)", "Custom packaging", "Not sure yet"];
    const safePackaging = PACKAGING_OPTIONS.includes(packaging) ? packaging : "";

    // Escape all user input before embedding into email HTML (prevents HTML injection)
    const e = (v: string) => escapeHtml((v || "").toString());
    const eName = e(name);
    const eEmail = e(email);
    const eCompany = e(company);
    const eProduct = e(product);
    const eWhatsapp = e(whatsapp);
    const eQuantity = e(quantity);
    const eSizes = e(sizes);
    const eDestination = e(destination);
    const ePackaging = e(safePackaging);
    const eMessage = e(message).replace(/\n/g, "<br/>");

    const htmlBody =
      '<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">' +
        '<div style="background-color: #0f172a; padding: 20px; color: #ffffff; text-align: center;">' +
          '<h2 style="margin: 0; font-size: 20px;">Lelion Autopart Inquiry Notification</h2>' +
        '</div>' +
        '<div style="padding: 30px; color: #334155; line-height: 1.6;">' +
          '<p style="margin-bottom: 25px;">You have received a new business lead from the website contact form.</p>' +
          '<table style="width: 100%; border-collapse: collapse;">' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; width: 150px;">Buyer Name:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + eName + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Business Email:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;"><a href="mailto:' + eEmail + '">' + eEmail + '</a></td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Company:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + (eCompany || "N/A") + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Product:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + eProduct + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">WhatsApp / Phone:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;"><a href="https://wa.me/' + (eWhatsapp ? eWhatsapp.replace(/[^0-9]/g, "") : "8618867886795") + '">' + (eWhatsapp || "N/A") + '</a></td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Est. Quantity:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + (eQuantity || "N/A") + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Required Sizes:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + (eSizes || "N/A") + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Destination Port / Country:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + (eDestination || "N/A") + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Packaging / Private Label:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + (ePackaging || "N/A") + '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Marketing Consent:</td>' +
              '<td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">' + (consentGiven ? "OPTED IN" : "Not given") + '</td>' +
            '</tr>' +
          '</table>' +
          '<div style="margin-top: 25px;">' +
            '<p style="font-weight: bold; margin-bottom: 10px;">Message / Requirements:</p>' +
            '<div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0;">' +
              (eMessage || "N/A") +
            '</div>' +
          '</div>' +
          '<div style="margin-top: 30px; border-top: 1px solid #f1f5f9; padding-top: 20px; font-size: 12px; color: #94a3b8;">' +
            '<p>Sent at: ' + new Date().toLocaleString() + '</p>' +
            '<p>Source: lelionautopart.com Inquiry System</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    await sendInquiryEmail({
      to: process.env.INQUIRY_RECIPIENT_EMAIL || "15970477274a@gmail.com",
      subject: "New B2B Inquiry: " + eProduct + " from " + eName,
      html: htmlBody,
      replyTo: email,
    });

    // Consent audit trail (server log). For GDPR Art.7 proof, a durable
    // consent table with timestamp + source + IP is recommended.
    console.log("Inquiry consent:", JSON.stringify({
      at: new Date().toISOString(),
      email: eEmail,
      marketingConsent: consentGiven,
      consentFieldValid: consentOk,
      source: "contact_form",
      ip: getClientIp(request)
    }));
    console.log("Email sent successfully");

    return NextResponse.json(
      { success: true, message: "Inquiry saved and notification sent!" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Inquiry system error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process the inquiry." },
      { status: 500 }
    );
  }
}
