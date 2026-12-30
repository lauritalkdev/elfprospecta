import "server-only";

import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/forms/enquiry";

const MAX_BODY_BYTES = 12 * 1024;
const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
const REQUEST_TIMEOUT_MS = 15_000;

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

      if (done) break;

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

export async function POST(request: NextRequest) {
  try {
    const contentType =
      request.headers.get("content-type") ?? "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        { ok: false, message: "Invalid request format." },
        415,
      );
    }

    const contentLengthHeader =
      request.headers.get("content-length");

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

    const rawBody = await readLimitedBody(request);

    if (rawBody === null) {
      return jsonResponse(
        { ok: false, message: "Request is too large." },
        413,
      );
    }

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

    const validation = enquirySchema.safeParse(body);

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
      return jsonResponse({ ok: true });
    }

    // Require explicit privacy consent.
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

    const apiKey = process.env.BREVO_API_KEY?.trim();
    const contactEmail = process.env.CONTACT_EMAIL?.trim();
    const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();
    const senderName = process.env.BREVO_SENDER_NAME?.trim();

    if (
      !apiKey ||
      !contactEmail ||
      !senderEmail ||
      !senderName
    ) {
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
      return jsonResponse(
        {
          ok: false,
          message:
            "We could not deliver your enquiry. Please try again later.",
        },
        502,
      );
    }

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