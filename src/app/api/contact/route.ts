
import "server-only";

import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/forms/enquiry";

const MAX_BODY_BYTES = 12 * 1024;
const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const REQUEST_TIMEOUT_MS = 10_000;

type JsonResponseBody = {
  ok: boolean;
  message?: string;
};

function jsonResponse(
  body: JsonResponseBody,
  status = 200,
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

async function readLimitedBody(
  request: NextRequest,
): Promise<string | null> {
  if (!request.body) {
    return "";
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      totalBytes += value.byteLength;

      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;

  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(combined);
}

async function verifyTurnstileToken(
  token: string,
  secret: string,
  remoteIp?: string,
): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const formData = new URLSearchParams({
      secret,
      response: token,
    });

    if (remoteIp) {
      formData.set("remoteip", remoteIp);
    }

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      return false;
    }

    const result: unknown = await response.json();

    if (
      typeof result !== "object" ||
      result === null ||
      !("success" in result)
    ) {
      return false;
    }

    return result.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Accept JSON requests only.
    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        { ok: false, message: "Invalid request format." },
        415,
      );
    }

    // Reject oversized requests when Content-Length is supplied.
    const contentLengthHeader = request.headers.get("content-length");

    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);

      if (
        !Number.isFinite(contentLength) ||
        contentLength < 0 ||
        contentLength > MAX_BODY_BYTES
      ) {
        return jsonResponse(
          { ok: false, message: "Request is too large." },
          413,
        );
      }
    }

    // Enforce the body-size limit even if Content-Length is absent.
    const rawBody = await readLimitedBody(request);

    if (rawBody === null) {
      return jsonResponse(
        { ok: false, message: "Request is too large." },
        413,
      );
    }

    // Parse incoming JSON.
    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse(
        { ok: false, message: "Invalid request data." },
        400,
      );
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return jsonResponse(
        { ok: false, message: "Invalid request data." },
        400,
      );
    }

    const submittedBody = body as Record<string, unknown>;

    // Extract the security token before schema validation.
    // The enquiry schema validates the form fields separately.
    const turnstileToken = submittedBody.turnstileToken;

    if (
      typeof turnstileToken !== "string" ||
      !turnstileToken.trim()
    ) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Security verification is incomplete. Please try again.",
        },
        400,
      );
    }

    // Validate using the same schema as the existing enquiry form.
    const validation = enquirySchema.safeParse(submittedBody);

    if (!validation.success) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Please review the information entered and try again.",
        },
        400,
      );
    }

    const data = validation.data;

    // Honeypot spam protection.
    if (data.website?.trim()) {
      // Return a generic success response without sending an email.
      return jsonResponse({ ok: true });
    }

    // Require explicit consent on the server.
    if (!data.consent) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Please accept the privacy notice before submitting.",
        },
        400,
      );
    }

    // Read Turnstile credentials from the server environment.
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

    if (!turnstileSecret) {
      return jsonResponse(
        {
          ok: false,
          message:
            "The security verification service is temporarily unavailable. Please try again later.",
        },
        503,
      );
    }

    // Verify the token with Cloudflare before sending any email.
    const forwardedFor = request.headers.get("x-forwarded-for");
    const remoteIp = forwardedFor
      ?.split(",")[0]
      ?.trim();

    const turnstileVerified = await verifyTurnstileToken(
      turnstileToken,
      turnstileSecret,
      remoteIp,
    );

    if (!turnstileVerified) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Security verification failed or expired. Please verify again and resubmit.",
        },
        403,
      );
    }

    // Read Brevo credentials and configuration.
    const apiKey = process.env.BREVO_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName = process.env.BREVO_SENDER_NAME;

    if (!apiKey || !contactEmail || !senderEmail || !senderName) {
      return jsonResponse(
        {
          ok: false,
          message:
            "The enquiry service is temporarily unavailable. Please try again later.",
        },
        503,
      );
    }

    const subject = `[Website Enquiry] ${data.topic}`;

    const emailContent = [
      "A new enquiry was submitted through the ELF-PROSPECTA website.",
      "",
      `Source: ${data.source}`,
      `Language: ${data.locale}`,
      "",
      "CONTACT DETAILS",
      `First name: ${data.firstName}`,
      `Last name: ${data.lastName}`,
      `Email: ${data.email}`,
      `Country: ${data.country}`,
      `City: ${data.city || "Not provided"}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Organization: ${data.organization || "Not provided"}`,
      "",
      "ENQUIRY DETAILS",
      `Topic: ${data.topic}`,
      `Project name: ${data.projectName || "Not provided"}`,
      `Opportunity stage: ${data.stage || "Not provided"}`,
      "",
      "MESSAGE",
      data.message,
    ].join("\n");

    // Prevent the request from waiting indefinitely on Brevo.
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS,
    );

    let brevoResponse: Response;

    try {
      brevoResponse = await fetch(BREVO_API_URL, {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: senderName,
            email: senderEmail,
          },
          to: [
            {
              email: contactEmail,
              name: "ELF-PROSPECTA Contact Team",
            },
          ],
          replyTo: {
            email: data.email,
            name: `${data.firstName} ${data.lastName}`,
          },
          subject,
          textContent: emailContent,
        }),
        signal: controller.signal,
        cache: "no-store",
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!brevoResponse.ok) {
      // Never expose the Brevo response or submitted personal data.
      return jsonResponse(
        {
          ok: false,
          message:
            "We could not deliver your enquiry. Please try again later.",
        },
        502,
      );
    }

    // Matches the response contract expected by EnquiryForm.tsx.
    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse(
      {
        ok: false,
        message:
          "An unexpected error occurred. Please try again later.",
      },
      500,
    );
  }
}
