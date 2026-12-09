
import { z } from "zod";

import {
  SUPPORTED_LOCALES,
} from "@/config/locales";

import {
  FEATURE_CONFIG,
} from "@/config/features";

import type {
  RouteId,
} from "@/config/routes";

/* =========================================================
   ELF–PROSPECTA–SAS
   Communication request and response contracts
   ========================================================= */

const localeSchema = z.enum(
  SUPPORTED_LOCALES
);

const emailSchema = z
  .string()
  .trim()
  .email()
  .max(254)
  .transform(
    (value) => value.toLowerCase()
  );

const turnstileTokenSchema = z
  .string()
  .trim()
  .min(1)
  .max(
    FEATURE_CONFIG.security
      .turnstileTokenLength
  );

/* Contact form */

export const contactRequestSchema =
  z.strictObject({
    locale: localeSchema,

    fullName: z
      .string()
      .trim()
      .min(2)
      .max(
        FEATURE_CONFIG.contact.limits.name
      ),

    email: emailSchema,

    phone: z
      .string()
      .trim()
      .max(
        FEATURE_CONFIG.contact.limits.phone
      )
      .optional(),

    organization: z
      .string()
      .trim()
      .max(
        FEATURE_CONFIG.contact
          .limits.organization
      )
      .optional(),

    subject: z
      .string()
      .trim()
      .min(3)
      .max(
        FEATURE_CONFIG.contact
          .limits.subject
      )
      .refine(
        (value) => !/[\r\n]/.test(value),
        "Invalid subject"
      ),

    message: z
      .string()
      .trim()
      .min(
        FEATURE_CONFIG.contact
          .limits.minimumMessage
      )
      .max(
        FEATURE_CONFIG.contact
          .limits.message
      ),

    privacyAcknowledged: z.literal(true),

    turnstileToken: turnstileTokenSchema,

    website: z.literal("").optional(),
  });

/* Newsletter form */

export const newsletterRequestSchema =
  z.strictObject({
    locale: localeSchema,

    firstName: z
      .string()
      .trim()
      .min(1)
      .max(
        FEATURE_CONFIG.newsletter
          .limits.firstName
      ),

    lastName: z
      .string()
      .trim()
      .min(1)
      .max(
        FEATURE_CONFIG.newsletter
          .limits.lastName
      ),

    email: emailSchema,

    marketingConsent: z.literal(true),

    turnstileToken: turnstileTokenSchema,

    website: z.literal("").optional(),
  });

/* Website assistant */

export const chatMessageSchema =
  z.strictObject({
    role: z.enum([
      "user",
      "assistant",
    ]),

    content: z
      .string()
      .trim()
      .min(1)
      .max(2000),
  });

export const chatRequestSchema =
  z.strictObject({
    locale: localeSchema,

    message: z
      .string()
      .trim()
      .min(2)
      .max(
        FEATURE_CONFIG.assistant
          .limits.messageLength
      ),

    history: z
      .array(chatMessageSchema)
      .max(
        FEATURE_CONFIG.assistant
          .limits.historyMessages
      )
      .optional(),

    turnstileToken:
      turnstileTokenSchema.optional(),
  });

/* Inferred request types */

export type ContactRequest = z.infer<
  typeof contactRequestSchema
>;

export type NewsletterRequest = z.infer<
  typeof newsletterRequestSchema
>;

export type ChatRequest = z.infer<
  typeof chatRequestSchema
>;

export type ChatMessage = z.infer<
  typeof chatMessageSchema
>;

/* Standard API error codes */

export type ApiErrorCode =
  | "INVALID_REQUEST"
  | "PAYLOAD_TOO_LARGE"
  | "METHOD_NOT_ALLOWED"
  | "FORBIDDEN"
  | "VERIFICATION_FAILED"
  | "RATE_LIMITED"
  | "FEATURE_DISABLED"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_ERROR";

/* Standard API response */

export interface ApiFailure {
  success: false;

  code: ApiErrorCode;
}

export interface ApiSuccess<T> {
  success: true;

  data: T;
}

export type ApiResponse<T> =
  | ApiSuccess<T>
  | ApiFailure;

/* Contact response */

export interface ContactResult {
  status: "accepted";
}

/* Newsletter response */

export interface NewsletterResult {
  status:
    | "confirmation_required"
    | "subscribed";
}

/* Website assistant sources */

export interface AssistantSource {
  routeId: RouteId;

  title: string;

  href: string;
}

/* Website assistant response */

export interface AssistantResult {
  answer: string;

  mode: "local" | "gemini";

  sources: AssistantSource[];
}

export type ContactResponse =
  ApiResponse<ContactResult>;

export type NewsletterResponse =
  ApiResponse<NewsletterResult>;

export type ChatResponse =
  ApiResponse<AssistantResult>;
