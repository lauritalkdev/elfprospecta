
import "server-only";

import type {
  AssistantMode,
  CommunicationFeature,
} from "@/config/features";

/* =========================================================
   ELF–PROSPECTA–SAS
   Private server environment configuration
   ========================================================= */

function readEnv(
  value: string | undefined
): string {
  return value?.trim() ?? "";
}

function readBoolean(
  value: string | undefined
): boolean {
  return (
    value?.trim().toLowerCase() === "true"
  );
}

function readPositiveInteger(
  value: string | undefined
): number | null {
  if (!value?.trim()) {
    return null;
  }

  const parsed = Number(value);

  return (
    Number.isSafeInteger(parsed) &&
    parsed > 0
  )
    ? parsed
    : null;
}

export function getServerEnv() {
  return {
    brevo: {
      apiKey: readEnv(
        process.env.BREVO_API_KEY
      ),

      senderEmail: readEnv(
        process.env.BREVO_SENDER_EMAIL
      ),

      listId: readPositiveInteger(
        process.env.BREVO_NEWSLETTER_LIST_ID
      ),

      doubleOptInTemplateId:
        readPositiveInteger(
          process.env
            .BREVO_DOI_TEMPLATE_ID
        ),

      doubleOptInRedirectUrl: readEnv(
        process.env
          .BREVO_DOI_REDIRECT_URL
      ),
    },

    turnstile: {
      siteKey: readEnv(
        process.env
          .NEXT_PUBLIC_TURNSTILE_SITE_KEY
      ),

      secretKey: readEnv(
        process.env.TURNSTILE_SECRET_KEY
      ),
    },

    gemini: {
      apiKey: readEnv(
        process.env.GEMINI_API_KEY
      ),

      model: readEnv(
        process.env.GEMINI_MODEL
      ),

      freeTierConfirmed: readBoolean(
        process.env.GEMINI_FREE_TIER_CONFIRMED
      ),

      complianceConfirmed: readBoolean(
        process.env.GEMINI_COMPLIANCE_CONFIRMED
      ),
    },

    features: {
      contact: readBoolean(
        process.env.CONTACT_ENABLED
      ),

      newsletter: readBoolean(
        process.env.NEWSLETTER_ENABLED
      ),

      gemini: readBoolean(
        process.env.GEMINI_ENABLED
      ),
    },
  };
}

/**
 * Requires both an explicit feature flag
 * and the relevant configuration.
 *
 * This checks configuration readiness,
 * not external credential validity.
 */
export function isFeatureReady(
  feature: CommunicationFeature
): boolean {
  const env = getServerEnv();

  const turnstileReady = Boolean(
    env.turnstile.siteKey &&
    env.turnstile.secretKey
  );

  switch (feature) {
    case "contact":
      return Boolean(
        env.features.contact &&
        env.brevo.apiKey &&
        env.brevo.senderEmail &&
        turnstileReady
      );

    case "newsletter":
      return Boolean(
        env.features.newsletter &&
        env.brevo.apiKey &&
        env.brevo.listId &&
        env.brevo.doubleOptInTemplateId &&
        env.brevo.doubleOptInRedirectUrl &&
        turnstileReady
      );

    case "gemini":
      return Boolean(
        env.features.gemini &&
        env.gemini.apiKey &&
        env.gemini.model &&
        env.gemini.freeTierConfirmed &&
        env.gemini.complianceConfirmed &&
        turnstileReady
      );

    default:
      return false;
  }
}

/**
 * Gemini still requires per-request
 * eligibility and quota enforcement.
 */
export function getConfiguredAssistantMode():
  AssistantMode {
  return isFeatureReady("gemini")
    ? "gemini"
    : "local";
}

export function getIntegrationStatus() {
  return {
    contact: isFeatureReady("contact"),

    newsletter:
      isFeatureReady("newsletter"),

    gemini: isFeatureReady("gemini"),

    assistantMode:
      getConfiguredAssistantMode(),
  };
}
