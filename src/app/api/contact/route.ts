import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * Minimal contact form endpoint.
 *
 * Responsibilities (and nothing more):
 * 1. Read + validate the submitted form data on the server.
 * 2. Send one email through Resend.
 * 3. Return a structured JSON success/error response.
 *
 * All environment variables are read here (server-side only).
 */
export const runtime = "nodejs";

/** Reasonable input length limits. */
const LIMITS = {
  fullName: 100,
  email: 254,
  phone: 30,
  subject: 150,
  message: 5000,
} as const;

/** Reject oversized request bodies before parsing them. */
const MAX_BODY_BYTES = 30_000;

/** Simple in-memory abuse protection: 5 submissions per IP every 10 minutes. */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const rateLimitBuckets = new Map<string, { attempts: number; resetAt: number }>();

type ContactPayload = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company: string; // hidden honeypot field
};

type SuccessResponse = {
  success: true;
  message: string;
};

type ErrorResponse = {
  success: false;
  message: string;
};

function success(message: string, status = 200): NextResponse<SuccessResponse> {
  return NextResponse.json({ success: true, message }, { status });
}

function error(message: string, status: number): NextResponse<ErrorResponse> {
  return NextResponse.json({ success: false, message }, { status });
}

/** Convert an unknown JSON value into a trimmed string. */
function readString(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim();
}

/** Remove control characters but keep newlines and tabs inside messages. */
function cleanText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/** Escape user submitted text before inserting it into the HTML email. */
const HTML_ENTITIES: Record<string, string> = {
  "&": "&" + "amp;",
  "<": "&" + "lt;",
  ">": "&" + "gt;",
  '"': "&" + "quot;",
  "'": "&" + "#39;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

/** Returns an error message, or null when the value is valid. */
function validateField(name: keyof ContactPayload, value: string): string | null {
  if (name === "company") return null; // honeypot, handled separately

  if (name === "phone") {
    return value.length > LIMITS.phone ? "Phone number is too long." : null;
  }

  if (value.length === 0) {
    switch (name) {
      case "fullName":
        return "Full name is required.";
      case "email":
        return "Email address is required.";
      case "subject":
        return "Subject is required.";
      case "message":
        return "Message is required.";
      default:
        return "This field is required.";
    }
  }

  if (name === "email" && !isValidEmail(value)) {
    return "Please enter a valid email address.";
  }

  if (name === "fullName" && value.length < 2) {
    return "Please enter your full name.";
  }

  if (name === "subject" && value.length < 3) {
    return "Subject must be at least 3 characters.";
  }

  if (name === "message" && value.length < 10) {
    return "Message must be at least 10 characters.";
  }

  const limit = LIMITS[name as "fullName" | "email" | "subject" | "message"];
  if (limit && value.length > limit) {
    return `This field must be ${limit} characters or fewer.`;
  }

  return null;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

/** Returns true when this IP has exceeded the allowed number of attempts. */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(ip);

  if (!bucket || bucket.resetAt <= now) {
    rateLimitBuckets.set(ip, { attempts: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });

    // Keep the map small by removing expired buckets.
    if (rateLimitBuckets.size > 500) {
      for (const [key, value] of rateLimitBuckets) {
        if (value.resetAt <= now) rateLimitBuckets.delete(key);
      }
    }

    return false;
  }

  bucket.attempts += 1;
  return bucket.attempts > RATE_LIMIT_MAX_ATTEMPTS;
}

function buildEmailHtml(payload: ContactPayload): string {
  const submittedAt = new Date().toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  });

  const rows: Array<{ label: string; value: string; multiline?: boolean }> = [
    { label: "Full Name", value: payload.fullName },
    { label: "Email", value: payload.email },
    { label: "Phone", value: payload.phone || "Not provided" },
    { label: "Subject", value: payload.subject },
    { label: "Message", value: payload.message, multiline: true },
    { label: "Submitted", value: submittedAt },
  ];

  const rowHtml = rows
    .map((row) => {
      const value = escapeHtml(row.value).replace(/\n/g, "<br />");
      return `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e8ecf5;font-size:13px;font-weight:700;color:#5a6478;width:130px;vertical-align:top;">
            ${row.label}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e8ecf5;font-size:14px;line-height:1.6;color:#1c2333;${row.multiline ? "white-space:pre-wrap;" : ""}">
            ${value}
          </td>
        </tr>`;
    })
    .join("");

  return `
  <!doctype html>
  <html lang="en">
    <body style="margin:0;padding:0;background:#f2f4f9;font-family:Arial,Helvetica,sans-serif;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f4f9;padding:24px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;border:1px solid #e8ecf5;overflow:hidden;">
              <tr>
                <td style="background:linear-gradient(100deg,#4d8fff,#8a70ee);padding:22px 24px;">
                  <p style="margin:0;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#dbe7ff;font-weight:700;">
                    Portfolio Contact Form
                  </p>
                  <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#ffffff;">
                    New message from ${escapeHtml(payload.fullName)}
                  </h1>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 16px 20px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e8ecf5;border-radius:12px;border-collapse:collapse;overflow:hidden;">
                    ${rowHtml}
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding:0 24px 24px;">
                  <p style="margin:0;font-size:12px;line-height:1.7;color:#7a8499;">
                    Reply directly to this email to answer ${escapeHtml(payload.fullName)}.
                    This message was submitted through the portfolio contact form.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

function buildEmailText(payload: ContactPayload): string {
  const submittedAt = new Date().toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  });

  return [
    "New portfolio contact form submission",
    "-------------------------------------",
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "Not provided"}`,
    `Subject: ${payload.subject}`,
    "",
    "Message:",
    payload.message,
    "",
    `Submitted: ${submittedAt}`,
    "",
    "Reply directly to this email to respond to the sender.",
  ].join("\n");
}

export async function POST(request: Request): Promise<NextResponse> {
  const rawBody = await request.text().catch(() => "");

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return error("The request is too large.", 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return error("Invalid request body.", 400);
  }

  if (typeof parsed !== "object" || parsed === null) {
    return error("Invalid request body.", 400);
  }

  const body = parsed as Record<string, unknown>;

  const payload: ContactPayload = {
    fullName: cleanText(readString(body.fullName)),
    email: cleanText(readString(body.email)),
    phone: cleanText(readString(body.phone)),
    subject: cleanText(readString(body.subject)),
    message: cleanText(readString(body.message)),
    company: cleanText(readString(body.company)),
  };

  // Honeypot: real visitors never see this field, so bots that fill it are
  // silently dropped here and no email is sent.
  if (payload.company.length > 0) {
    return success("Your message has been sent successfully.");
  }

  const fieldOrder: Array<keyof ContactPayload> = [
    "fullName",
    "email",
    "phone",
    "subject",
    "message",
  ];

  for (const field of fieldOrder) {
    const message = validateField(field, payload[field]);
    if (message) {
      return error(message, 400);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.MY_EMAIL;

  if (!apiKey || !from || !to) {
    // Do not expose which variable is missing to the public.
    console.error(
      "[contact] Missing environment variable. Required: RESEND_API_KEY, EMAIL_FROM, MY_EMAIL"
    );
    return error("Unable to send your message. Please try again.", 500);
  }

  if (isRateLimited(getClientIp(request))) {
    return error("Too many messages sent. Please try again later.", 429);
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error: resendError } = await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject: `Portfolio: ${payload.subject} — from ${payload.fullName}`.slice(0, 200),
      html: buildEmailHtml(payload),
      text: buildEmailText(payload),
    });

    if (resendError || !data?.id) {
      // Log the real reason for debugging, but never return it to the client.
      console.error("[contact] Resend failed:", resendError);
      return error("Unable to send your message. Please try again.", 502);
    }

    return success("Your message has been sent successfully.");
  } catch (requestError) {
    console.error("[contact] Unexpected error:", requestError);
    return error("Unable to send your message. Please try again.", 502);
  }
}

/** Reject every method other than POST with the correct status code. */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { success: false, message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
