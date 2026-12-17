
import { z } from "zod";

/* =========================================================
   ELF-PROSPECTA-SAS
   Shared enquiry validation contract
   ========================================================= */

export const ENQUIRY_SOURCES = [
  "contact",
  "whoWeServe",
  "submitOpportunity",
] as const;

export const ENQUIRY_TOPICS = [
  "investment",
  "partnership",
  "enterprise",
  "realEstate",
  "technology",
  "governance",
  "general",
] as const;

export const OPPORTUNITY_STAGES = [
  "idea",
  "planning",
  "earlyStage",
  "operating",
  "growth",
  "other",
] as const;

export type EnquirySource =
  (typeof ENQUIRY_SOURCES)[number];

export type EnquiryTopic =
  (typeof ENQUIRY_TOPICS)[number];

export type OpportunityStage =
  (typeof OPPORTUNITY_STAGES)[number];

export const ENQUIRY_ENDPOINT = "/api/contact";

export const enquirySchema = z.object({
  source: z.enum(ENQUIRY_SOURCES),

  locale: z.enum(["en", "fr"]),

  firstName: z.string().trim().min(2).max(80),

  lastName: z.string().trim().min(2).max(80),

  country: z.string().trim().min(2).max(100),

  city: z.string().trim().min(2).max(100),

  email: z.string().trim().max(254).email(),

  phone: z.string().trim().max(40).refine(
    (value) =>
      value === "" ||
      /^\+?[0-9 ()-]{6,40}$/.test(value)
  ),

  organization: z.string().trim().max(160),

  topic: z.enum(ENQUIRY_TOPICS),

  projectName: z.string().trim().max(160),

  stage: z.union([
    z.literal(""),
    z.enum(OPPORTUNITY_STAGES),
  ]),

  message: z.string().trim().min(20).max(4000),

  consent: z.boolean().refine(
    (value) => value === true
  ),

  // Honeypot. Server-side verification in Milestone 5.
  website: z.string().max(0),

}).strict().superRefine((data, context) => {
  if (data.source === "submitOpportunity") {
    if (data.projectName.length < 2) {
      context.addIssue({
        code: "custom",
        path: ["projectName"],
        message: "Project name is required.",
      });
    }

    if (data.stage === "") {
      context.addIssue({
        code: "custom",
        path: ["stage"],
        message: "Opportunity stage is required.",
      });
    }
  }
});

export type EnquiryPayload =
  z.infer<typeof enquirySchema>;

/* =========================================================
   SERVER RESPONSE CONTRACT
   ========================================================= */

export type EnquiryResponse =
  | {
      ok: true;
    }
  | {
      ok: false;
      code:
        | "INVALID_INPUT"
        | "DELIVERY_DISABLED"
        | "RATE_LIMITED"
        | "DELIVERY_FAILED"
        | "VERIFICATION_FAILED";
    };
