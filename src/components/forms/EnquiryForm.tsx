
"use client";

import {
  useState,
  type FormEvent,
} from "react";

import Script from "next/script";
import Link from "next/link";

import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  ENQUIRY_ENDPOINT,
  ENQUIRY_TOPICS,
  OPPORTUNITY_STAGES,
  enquirySchema,
  type EnquirySource,
  type EnquiryTopic,
  type OpportunityStage,
  type EnquiryPayload,
} from "@/lib/forms/enquiry";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    turnstile?: {
      reset: () => void;
    };
  }
}

/* =========================================================
   FORM INTERFACES
   ========================================================= */

interface EnquiryFormProps {
  locale: Locale;
  source: EnquirySource;
  deliveryEnabled?: boolean;
  privacyHref?: string;
}

type FormStatus =
  | "idle"
  | "invalid"
  | "preview"
  | "submitting"
  | "success"
  | "error";

type FieldErrors = Partial<
  Record<keyof EnquiryPayload, string>
>;

type TextFieldName =
  | "firstName"
  | "lastName"
  | "country"
  | "city"
  | "email"
  | "phone"
  | "organization"
  | "projectName";

type Bilingual = readonly [string, string];

const TOPIC_LABELS:
  Record<EnquiryTopic, Bilingual> = {
    investment: ["Investment", "Investissement"],
    partnership: ["Strategic Partnership", "Partenariat stratégique"],
    enterprise: ["Business & Enterprise", "Entreprise"],
    realEstate: ["Real Estate & Development", "Immobilier et développement"],
    technology: ["Technology & Innovation", "Technologie et innovation"],
    governance: ["Corporate & Governance", "Institution et gouvernance"],
    general: ["Other / General Enquiry", "Autre / Demande générale"],
  };

const STAGE_LABELS:
  Record<OpportunityStage, Bilingual> = {
    idea: ["Concept / Idea", "Concept / Idée"],
    planning: ["Planning & Feasibility", "Planification et faisabilité"],
    earlyStage: ["Early Stage", "Phase initiale"],
    operating: ["Already Operating", "Déjà en activité"],
    growth: ["Growth / Expansion", "Croissance / Expansion"],
    other: ["Other", "Autre"],
  };

/* =========================================================
   MAIN FORM
   ========================================================= */

export default function EnquiryForm({
  locale,
  source,
  deliveryEnabled = false,
  privacyHref,
}: EnquiryFormProps) {
  const [status, setStatus] =
    useState<FormStatus>("idle");

  const [errors, setErrors] =
    useState<FieldErrors>({});

  const isOpportunity =
    source === "submitOpportunity";

  const submitting =
    status === "submitting";

  const t = (en: string, fr: string): string =>
    locale === "en" ? en : fr;

  const local = (value: Bilingual): string =>
    t(...value);

  const fieldId = (name: string) =>
    `${source}-${name}`;

  const fieldClass = (name: keyof EnquiryPayload) =>
    cn(
      "form-field w-full",
      errors[name] && "border-red-600",
    );

  const genericError = t(
    "Please check this field.",
    "Veuillez vérifier ce champ.",
  );

  const validationMessages: FieldErrors = {
    firstName: t(
      "Enter your first name (2–80 characters).",
      "Saisissez votre prénom (2 à 80 caractères).",
    ),

    lastName: t(
      "Enter your last name (2–80 characters).",
      "Saisissez votre nom (2 à 80 caractères).",
    ),

    email: t(
      "Enter a valid email address.",
      "Saisissez une adresse e-mail valide.",
    ),

    country: t(
      "Enter your country of residence.",
      "Saisissez votre pays de résidence.",
    ),

    city: t(
      "Enter your city.",
      "Saisissez votre ville.",
    ),

    phone: t(
      "Enter a valid telephone number or leave it blank.",
      "Saisissez un numéro de téléphone valide ou laissez ce champ vide.",
    ),

    topic: t(
      "Select a relevant enquiry topic.",
      "Sélectionnez un sujet pertinent.",
    ),

    projectName: t(
      "Enter the name of your business or project.",
      "Saisissez le nom de votre entreprise ou projet.",
    ),

    stage: t(
      "Select the current project stage.",
      "Sélectionnez le stade actuel du projet.",
    ),

    message: t(
      "Enter a message of 20–4,000 characters.",
      "Saisissez un message de 20 à 4 000 caractères.",
    ),

    consent: t(
      "Please confirm your consent before continuing.",
      "Veuillez confirmer votre consentement avant de continuer.",
    ),
  };

  function renderError(name: keyof EnquiryPayload) {
    return errors[name] ? (
      <p
        id={`${fieldId(name)}-error`}
        className="mt-1 text-xs text-red-700"
      >
        {errors[name]}
      </p>
    ) : null;
  }

  function renderTextField(
    name: TextFieldName,
    label: string,
    options: {
      required?: boolean;
      type?: "text" | "email" | "tel";
      autoComplete?: string;
      maxLength?: number;
    } = {},
  ) {
    return (
      <div>
        <label
          htmlFor={fieldId(name)}
          className="mb-2 block text-sm font-medium text-brand-navy"
        >
          {label}
          {options.required && (
            <span aria-hidden="true"> *</span>
          )}
        </label>

        <input
          id={fieldId(name)}
          name={name}
          type={options.type ?? "text"}
          required={options.required}
          autoComplete={options.autoComplete}
          maxLength={options.maxLength ?? 100}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={
            errors[name]
              ? `${fieldId(name)}-error`
              : undefined
          }
          className={fieldClass(name)}
          disabled={submitting}
        />

        {renderError(name)}
      </div>
    );
  }

  /* =======================================================
     VALIDATION & SUBMISSION
     ======================================================= */

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    const getText = (name: string) =>
      String(data.get(name) ?? "");

    setErrors({});
    setStatus("idle");

    const parsed = enquirySchema.safeParse({
      source,
      locale,

      firstName: getText("firstName"),
      lastName: getText("lastName"),
      country: getText("country"),
      city: getText("city"),
      email: getText("email"),
      phone: getText("phone"),
      organization: getText("organization"),
      topic: getText("topic"),

      projectName: isOpportunity
        ? getText("projectName")
        : "",

      stage: isOpportunity
        ? getText("stage")
        : "",

      message: getText("message"),
      consent: data.get("consent") === "on",
      website: getText("website"),
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};

      for (const issue of parsed.error.issues) {
        const name =
          issue.path[0] as keyof EnquiryPayload;

        if (name) {
          nextErrors[name] =
            validationMessages[name] ??
            genericError;
        }
      }

      setErrors(nextErrors);
      setStatus("invalid");
      return;
    }

    // Development mode: validation only.
    // No network request or email transmission.
    if (!deliveryEnabled) {
      setStatus("preview");
      return;
    }

    // Cloudflare Turnstile token is automatically added
    // to FormData by its widget.
    const turnstileToken =
      getText("cf-turnstile-response");

    if (!turnstileToken) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(
        ENQUIRY_ENDPOINT,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          credentials: "same-origin",

          body: JSON.stringify({
            ...parsed.data,
            turnstileToken,
          }),
        },
      );

      const result: unknown =
        await response.json().catch(() => null);

      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("ok" in result) ||
        result.ok !== true
      ) {
        throw new Error("Enquiry submission failed.");
      }

      form.reset();
      window.turnstile?.reset();
      setStatus("success");
    } catch {
      // Turnstile tokens are single-use.
      // Reset the widget so the visitor can try again.
      window.turnstile?.reset();
      setStatus("error");
    }
  }

  const feedback = {
    invalid: t(
      "Please review the highlighted fields.",
      "Veuillez vérifier les champs signalés.",
    ),

    preview: t(
      "Validation successful. This form is in preview mode. No enquiry has been sent.",
      "Validation réussie. Ce formulaire est en mode aperçu. Aucune demande n'a été envoyée.",
    ),

    success: t(
      "Thank you. Your enquiry has been submitted successfully.",
      "Merci. Votre demande a été soumise avec succès.",
    ),

    error: t(
      "Your enquiry could not be submitted or security verification is incomplete. Please complete the security check and try again.",
      "Votre demande n'a pas pu être soumise ou la vérification de sécurité est incomplète. Veuillez compléter la vérification et réessayer.",
    ),
  };

  /* =======================================================
     FORM PRESENTATION
     ======================================================= */

  return (
    <section
      id="enquiry-form"
      className="section-padding section-soft scroll-mt-28"
    >
      <Container>
        <div className="mx-auto max-w-3xl space-y-8">

          <SectionHeading
            eyebrow={
              isOpportunity
                ? t(
                    "Introduce Your Opportunity",
                    "Présentez votre opportunité",
                  )
                : t(
                    "Start a Conversation",
                    "Engager une conversation",
                  )
            }

            title={
              isOpportunity
                ? t(
                    "Opportunity Submission",
                    "Soumission d'une opportunité",
                  )
                : t(
                    "Send Us an Enquiry",
                    "Envoyez-nous une demande",
                  )
            }

            description={t(
              "Please complete the relevant information below. Fields marked with an asterisk are required.",
              "Veuillez compléter les informations ci-dessous. Les champs marqués d'un astérisque sont obligatoires.",
            )}
          />

          {!deliveryEnabled && (
            <div
              role="status"
              className="rounded-lg border border-brand-gold/40 bg-white p-4 text-sm text-text-secondary"
            >
              {t(
                "Form preview: online enquiry delivery is not yet enabled. You can test validation, but no information will be transmitted.",
                "Aperçu du formulaire : l'envoi des demandes en ligne n'est pas encore activé. Vous pouvez tester la validation, mais aucune information ne sera transmise.",
              )}
            </div>
          )}

          <form
            method="post"
            action={ENQUIRY_ENDPOINT}
            onSubmit={handleSubmit}
            noValidate
            aria-busy={submitting}
            className="rounded-xl border border-border bg-white p-5 shadow-sm sm:p-8"
          >
            <fieldset
              disabled={submitting}
              className="space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {renderTextField(
                  "firstName",
                  t("First Name", "Prénom"),
                  {
                    required: true,
                    autoComplete: "given-name",
                    maxLength: 80,
                  },
                )}

                {renderTextField(
                  "lastName",
                  t("Last Name", "Nom"),
                  {
                    required: true,
                    autoComplete: "family-name",
                    maxLength: 80,
                  },
                )}

                {renderTextField(
                  "country",
                  t(
                    "Country of Residence",
                    "Pays de résidence",
                  ),
                  {
                    required: true,
                    autoComplete: "country-name",
                  },
                )}

                {renderTextField(
                  "city",
                  t("City", "Ville"),
                  {
                    required: true,
                    autoComplete: "address-level2",
                  },
                )}

                {renderTextField(
                  "email",
                  t("Email Address", "Adresse e-mail"),
                  {
                    required: true,
                    type: "email",
                    autoComplete: "email",
                    maxLength: 254,
                  },
                )}

                {renderTextField(
                  "phone",
                  t(
                    "Telephone Number (Optional)",
                    "Téléphone (facultatif)",
                  ),
                  {
                    type: "tel",
                    autoComplete: "tel",
                    maxLength: 40,
                  },
                )}
              </div>

              {renderTextField(
                "organization",
                t(
                  "Organization (Optional)",
                  "Organisation (facultatif)",
                ),
                {
                  autoComplete: "organization",
                  maxLength: 160,
                },
              )}

              <div>
                <label
                  htmlFor={fieldId("topic")}
                  className="mb-2 block text-sm font-medium text-brand-navy"
                >
                  {t("Enquiry Topic", "Sujet de la demande")} *
                </label>

                <select
                  id={fieldId("topic")}
                  name="topic"
                  required
                  defaultValue=""
                  aria-invalid={Boolean(errors.topic)}
                  aria-describedby={
                    errors.topic
                      ? `${fieldId("topic")}-error`
                      : undefined
                  }
                  className={fieldClass("topic")}
                >
                  <option value="" disabled>
                    {t(
                      "Select a topic",
                      "Sélectionnez un sujet",
                    )}
                  </option>

                  {ENQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {local(TOPIC_LABELS[topic])}
                    </option>
                  ))}
                </select>

                {renderError("topic")}
              </div>

              {isOpportunity && (
                <>
                  {renderTextField(
                    "projectName",
                    t(
                      "Business or Project Name",
                      "Nom de l'entreprise ou du projet",
                    ),
                    {
                      required: true,
                      maxLength: 160,
                    },
                  )}

                  <div>
                    <label
                      htmlFor={fieldId("stage")}
                      className="mb-2 block text-sm font-medium text-brand-navy"
                    >
                      {t(
                        "Current Project Stage",
                        "Stade actuel du projet",
                      )} *
                    </label>

                    <select
                      id={fieldId("stage")}
                      name="stage"
                      required
                      defaultValue=""
                      aria-invalid={Boolean(errors.stage)}
                      aria-describedby={
                        errors.stage
                          ? `${fieldId("stage")}-error`
                          : undefined
                      }
                      className={fieldClass("stage")}
                    >
                      <option value="" disabled>
                        {t(
                          "Select a stage",
                          "Sélectionnez une étape",
                        )}
                      </option>

                      {OPPORTUNITY_STAGES.map((stage) => (
                        <option key={stage} value={stage}>
                          {local(STAGE_LABELS[stage])}
                        </option>
                      ))}
                    </select>

                    {renderError("stage")}
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor={fieldId("message")}
                  className="mb-2 block text-sm font-medium text-brand-navy"
                >
                  {isOpportunity
                    ? t(
                        "Describe Your Opportunity",
                        "Décrivez votre opportunité",
                      )
                    : t("Message", "Message")} *
                </label>

                <textarea
                  id={fieldId("message")}
                  name="message"
                  rows={7}
                  required
                  minLength={20}
                  maxLength={4000}
                  placeholder={
                    isOpportunity
                      ? t(
                          "Describe the opportunity, target market, location and partnership or support sought.",
                          "Décrivez l'opportunité, le marché cible, la localisation et le partenariat ou soutien recherché.",
                        )
                      : t(
                          "How can we help you?",
                          "Comment pouvons-nous vous aider ?",
                        )
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? `${fieldId("message")}-error`
                      : undefined
                  }
                  className={cn(
                    fieldClass("message"),
                    "resize-y",
                  )}
                />

                {renderError("message")}

                <p className="mt-2 text-xs text-text-secondary">
                  {t(
                    "Maximum 4,000 characters. Do not include confidential or sensitive information.",
                    "Maximum 4 000 caractères. N'incluez pas d'informations confidentielles ou sensibles.",
                  )}
                </p>
              </div>

              {/* Honeypot for server-side spam protection. */}
              <div hidden aria-hidden="true">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Consent */}
              <div className="rounded-lg border border-border bg-surface-soft p-4">
                <label
                  htmlFor={fieldId("consent")}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <input
                    id={fieldId("consent")}
                    name="consent"
                    type="checkbox"
                    required
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={
                      errors.consent
                        ? `${fieldId("consent")}-error`
                        : undefined
                    }
                    className="mt-1 size-4 shrink-0 accent-brand-navy"
                  />

                  <span>
                    {t(
                      "I agree that ELF–PROSPECTA–SAS may use the information provided to review and respond to my enquiry.",
                      "J'accepte qu'ELF–PROSPECTA–SAS utilise les informations fournies pour examiner ma demande et y répondre.",
                    )} *
                  </span>
                </label>

                {renderError("consent")}

                {privacyHref && (
                  <Link
                    href={privacyHref}
                    className="mt-3 inline-block text-xs font-semibold text-brand-navy underline underline-offset-2"
                  >
                    {t(
                      "Read our Privacy Policy",
                      "Lire notre politique de confidentialité",
                    )}
                  </Link>
                )}
              </div>

              {/* Cloudflare Turnstile protection */}
              {deliveryEnabled && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-brand-navy">
                    {t(
                      "Security Verification",
                      "Vérification de sécurité",
                    )}
                  </p>

                  <Script
                    src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                    strategy="afterInteractive"
                  />

                  <div
                    className="cf-turnstile"
                    data-sitekey={
                      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
                    }
                    data-theme="light"
                    data-size="flexible"
                  />

                  <p className="text-xs text-text-secondary">
                    {t(
                      "Please complete the security verification before submitting.",
                      "Veuillez compléter la vérification de sécurité avant de soumettre.",
                    )}
                  </p>
                </div>
              )}

              {/* Submission control */}
              <button
                type="submit"
                disabled={submitting}
                className="
                  inline-flex w-full items-center
                  justify-center gap-2 rounded-lg
                  bg-brand-navy px-6 py-3.5
                  text-sm font-semibold text-white
                  transition-colors hover:bg-brand-green
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-brand-gold
                  disabled:cursor-not-allowed
                  disabled:opacity-60 sm:w-auto
                "
              >
                {submitting ? (
                  <>
                    <LoaderCircle
                      aria-hidden="true"
                      className="size-4 animate-spin"
                    />
                    {t("Submitting...", "Envoi en cours...")}
                  </>
                ) : (
                  <>
                    {!deliveryEnabled
                      ? t("Validate Enquiry", "Valider la demande")
                      : isOpportunity
                        ? t(
                            "Submit Opportunity",
                            "Soumettre l'opportunité",
                          )
                        : t(
                            "Send Enquiry",
                            "Envoyer la demande",
                          )}

                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4"
                    />
                  </>
                )}
              </button>
            </fieldset>

            {/* Accessible feedback */}
            {status !== "idle" &&
              status !== "submitting" && (
                <div
                  role={
                    status === "invalid" ||
                    status === "error"
                      ? "alert"
                      : "status"
                  }
                  className={cn(
                    "mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm",

                    status === "success" &&
                      "border-green-200 bg-green-50 text-green-800",

                    status === "preview" &&
                      "border-amber-200 bg-amber-50 text-amber-900",

                    (status === "invalid" ||
                      status === "error") &&
                      "border-red-200 bg-red-50 text-red-800",
                  )}
                >
                  {status === "success" ? (
                    <CheckCircle2
                      aria-hidden="true"
                      className="size-5 shrink-0"
                    />
                  ) : (
                    <AlertCircle
                      aria-hidden="true"
                      className="size-5 shrink-0"
                    />
                  )}

                  <p>{feedback[status]}</p>
                </div>
              )}
          </form>

          <div className="flex items-start gap-3 text-xs leading-relaxed text-text-secondary">
            <ShieldCheck
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-green"
            />

            <p>
              {t(
                "This form is for initial enquiries only. Submitting an enquiry does not establish an investment agreement or guarantee financing.",
                "Ce formulaire est destiné aux demandes initiales uniquement. Une soumission ne constitue pas un accord d'investissement et ne garantit pas un financement.",
              )}
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}
