
"use client";

import { usePathname } from "next/navigation";

import {
  ArrowLeft,
  Compass,
} from "lucide-react";

import {
  resolveLocale,
} from "@/config/locales";

import {
  getLocalizedRoute,
} from "@/config/routes";

import {
  ButtonLink,
} from "@/components/ui/Button";

import Container from
  "@/components/ui/Container";

const NOT_FOUND_LABELS = {
  en: {
    eyebrow: "Page not found",

    title:
      "We couldn't find that page.",

    description:
      "The page you are looking for may not exist, may have moved or may not yet be available.",

    action:
      "Return to Homepage",
  },

  fr: {
    eyebrow: "Page introuvable",

    title:
      "Nous n'avons pas trouvé cette page.",

    description:
      "La page que vous recherchez n'existe peut-être pas, a été déplacée ou n'est pas encore disponible.",

    action:
      "Retour à l'accueil",
  },
} as const;

export default function NotFound() {
  const pathname =
    usePathname() ?? "/en";

  const locale = resolveLocale(
    pathname
      .split("/")
      .filter(Boolean)[0]
  );

  const labels =
    NOT_FOUND_LABELS[locale];

  return (
    <section className="section-padding bg-surface-soft">
      <Container size="reading">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex size-24 items-center justify-center rounded-full border border-brand-gold/30 bg-white">
            <Compass
              aria-hidden="true"
              className="size-12 text-brand-gold-dark"
            />
          </div>

          <span className="section-eyebrow">
            {labels.eyebrow}
          </span>

          <p className="font-serif text-7xl font-semibold text-brand-gold-dark sm:text-9xl">
            404
          </p>

          <h1 className="text-3xl sm:text-4xl">
            {labels.title}
          </h1>

          <p className="max-w-xl text-text-secondary">
            {labels.description}
          </p>

          <ButtonLink
            href={getLocalizedRoute(
              "home",
              locale
            )}
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4"
            />

            {labels.action}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
