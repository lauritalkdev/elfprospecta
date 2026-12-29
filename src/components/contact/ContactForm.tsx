
"use client";

import { FormEvent, useState } from "react";

type Locale = "en" | "fr";

type ContactFormProps = {
  locale?: Locale;
};

const content = {
  en: {
    firstName: "First name",
    lastName: "Last name",
    email: "Business email address",
    subject: "Subject",
    message: "Your message",
    submit: "Send enquiry",
    sending: "Sending...",
    consent: "I agree that my information may be used to respond to this enquiry.",
    privacy: "Please review our Privacy Policy.",
    success: "Your enquiry has been sent successfully. Thank you for contacting us.",
    error: "We could not send your enquiry. Please try again later.",
    required: "Please complete all required fields correctly.",
  },
  fr: {
    firstName: "Prénom",
    lastName: "Nom",
    email: "Adresse e-mail professionnelle",
    subject: "Objet",
    message: "Votre message",
    submit: "Envoyer la demande",
    sending: "Envoi en cours...",
    consent: "J’accepte que mes informations soient utilisées pour répondre à cette demande.",
    privacy: "Veuillez consulter notre Politique de confidentialité.",
    success: "Votre demande a été envoyée avec succès. Merci de nous avoir contactés.",
    error: "Votre demande n’a pas pu être envoyée. Veuillez réessayer plus tard.",
    required: "Veuillez remplir correctement tous les champs obligatoires.",
  },
};

export default function ContactForm({ locale = "en" }: ContactFormProps) {
  const t = content[locale];

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: String(formData.get("firstName") || "").trim(),
      lastName: String(formData.get("lastName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      locale,
      website: String(formData.get("website") || ""),
    };

    if (!formData.get("consent")) {
      setStatus("error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10";

  const labelClass = "mb-2 block text-sm font-medium text-slate-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelClass}>
            {t.firstName} *
          </label>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            required
            minLength={2}
            maxLength={80}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="lastName" className={labelClass}>
            {t.lastName} *
          </label>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            required
            minLength={2}
            maxLength={80}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          {t.email} *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          {t.subject} *
        </label>
        <input
          id="subject"
          name="subject"
          required
          minLength={3}
          maxLength={150}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {t.message} *
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={5000}
          rows={6}
          className={fieldClass}
        />
      </div>

      {/* Honeypot field for basic bot detection */}
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 accent-blue-900"
        />
        <label htmlFor="consent" className="text-sm text-slate-600">
          {t.consent}{" "}
          <a
            href={`/${locale}/legal/privacy`}
            className="font-medium text-blue-900 underline underline-offset-2"
          >
            {t.privacy}
          </a>
        </label>
      </div>

      {status === "success" && (
        <p role="status" className="rounded-lg bg-green-50 p-4 text-sm text-green-800">
          {t.success}
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
          {t.error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-lg bg-blue-950 px-7 py-3 font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? t.sending : t.submit}
      </button>

      <p className="text-xs text-slate-500">{t.required}</p>
    </form>
  );
}
