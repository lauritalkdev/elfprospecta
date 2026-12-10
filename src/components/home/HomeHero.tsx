
"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  HOME_HERO_CONFIG,
  HOME_HERO_LABELS,
} from "@/content/shared/home-hero";

import Container from "@/components/ui/Container";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF-PROSPECTA-SAS
   Cinematic bilingual homepage carousel
   ========================================================= */

export interface HomeHeroDisplaySlide {
  readonly id: string;
  readonly headline: string;
  readonly image: string | null;
  readonly imagePosition: string;
  readonly href: string;
}

interface HomeHeroProps {
  locale: Locale;
  title: string;
  descriptor: string;
  slides: readonly HomeHeroDisplaySlide[];
  partnerHref: string;
}

export default function HomeHero({
  locale,
  title,
  descriptor,
  slides,
  partnerHref,
}: HomeHeroProps) {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [paused, setPaused] =
    useState(false);

  const [hovered, setHovered] =
    useState(false);

  const [focused, setFocused] =
    useState(false);

  const reducedMotion =
    useReducedMotion();

  const count = slides.length;

  const labels = HOME_HERO_LABELS;

  const activeSlide =
    slides[activeIndex % (count || 1)];

  const autoplay =
    HOME_HERO_CONFIG.autoplay &&
    !paused &&
    !hovered &&
    !focused &&
    !reducedMotion &&
    count > 1;

  const transitionDuration =
    reducedMotion
      ? 0
      : HOME_HERO_CONFIG.transitionMs / 1000;

  useEffect(() => {
    if (!autoplay) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex(
          (current) => (current + 1) % count
        );
      }
    }, HOME_HERO_CONFIG.intervalMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [autoplay, count, activeIndex]);

  function selectSlide(index: number) {
    if (count < 1) {
      return;
    }

    setActiveIndex(
      (index + count) % count
    );
  }

  if (!activeSlide) {
    return null;
  }

  const controlClass = cn(
    "inline-flex size-11 shrink-0",
    "items-center justify-center",
    "rounded-full border border-white/30",
    "bg-brand-navy-deep/40 text-white",
    "transition-colors",
    "hover:border-brand-gold",
    "hover:bg-brand-gold",
    "hover:text-brand-navy-deep",
    "focus-visible:outline-offset-4"
  );

  return (
    <section
      aria-label={labels.carousel[locale]}
      aria-roledescription={
        locale === "en"
          ? "carousel"
          : "carrousel"
      }
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setHovered(true);
        }
      }}
      onPointerLeave={() => {
        setHovered(false);
      }}
      onFocusCapture={() => {
        setFocused(true);
      }}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setFocused(false);
        }
      }}
      className="
        relative isolate flex
        min-h-[620px] flex-col
        overflow-hidden bg-brand-navy-deep
        text-white sm:min-h-[680px]
        lg:min-h-[760px]
      "
    >
      {/* Cinematic background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          overflow-hidden
        "
      >
        <div className="absolute inset-0 bg-linear-to-br from-brand-navy-deep via-brand-navy to-brand-navy-light" />

        <AnimatePresence initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: transitionDuration,
              ease: "easeInOut",
            }}
            className="absolute inset-0"
          >
            {activeSlide.image && (
              <Image
                src={activeSlide.image}
                alt=""
                fill
                unoptimized
                sizes="100vw"
                loading="eager"
                fetchPriority={
                  activeIndex === 0
                    ? "high"
                    : "auto"
                }
                style={{
                  objectPosition:
                    activeSlide.imagePosition,
                }}
                className="object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Readability overlays */}

        <div className="absolute inset-0 bg-brand-navy-deep/35" />

        <div className="absolute inset-0 bg-linear-to-r from-brand-navy-deep/95 via-brand-navy-deep/65 to-brand-navy-deep/15" />

        <div className="absolute inset-0 bg-linear-to-t from-brand-navy-deep/90 via-transparent to-transparent" />
      </div>

      {/* Hero content */}

      <Container
        size="wide"
        className="relative flex flex-1 items-center py-16 sm:py-20 lg:py-24"
      >
        <div className="w-full max-w-5xl">

          <h1 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-brand-gold-light sm:text-base">
            {title}
          </h1>

          <p className="max-w-2xl text-xs font-medium uppercase tracking-wider text-slate-200 sm:text-sm">
            {descriptor}
          </p>

          <div className="my-7 h-0.5 w-16 bg-brand-gold sm:my-9" />

          <div
            aria-live={
              autoplay ? "off" : "polite"
            }
            aria-atomic="true"
            className="min-h-[230px] sm:min-h-[240px] lg:min-h-[225px]"
          >
            <motion.p
              key={activeSlide.id}
              initial={{
                opacity: 0,
                y: reducedMotion ? 0 : 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.65,
              }}
              className="
                max-w-5xl font-serif
                text-3xl font-semibold
                leading-[1.18] tracking-tight
                text-white sm:text-5xl
                lg:text-6xl xl:text-7xl
              "
            >
              {activeSlide.headline}
            </motion.p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 sm:gap-4">
            <Link
              href={activeSlide.href}
              className="
                inline-flex min-h-12
                items-center justify-center
                gap-3 rounded-md
                bg-brand-gold px-6 py-3
                text-sm font-semibold
                text-brand-navy-deep
                transition-colors
                hover:bg-brand-gold-light
              "
            >
              {labels.explore[locale]}

              <ArrowUpRight
                aria-hidden="true"
                className="size-4"
              />
            </Link>

            <Link
              href={partnerHref}
              className="
                inline-flex min-h-12
                items-center justify-center
                rounded-md border
                border-white/50
                bg-white/5 px-6 py-3
                text-sm font-semibold
                text-white transition-colors
                hover:border-brand-gold
                hover:bg-white/10
              "
            >
              {labels.partner[locale]}
            </Link>
          </div>
        </div>
      </Container>

      {/* Manual carousel controls */}

      <div className="relative border-t border-white/15 bg-brand-navy-deep/30">
        <Container
          size="wide"
          className="flex flex-wrap items-center justify-between gap-4 py-5"
        >
          <div className="flex items-center gap-2">

            {HOME_HERO_CONFIG.showNavigation && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    selectSlide(activeIndex - 1)
                  }
                  aria-label={labels.previous[locale]}
                  className={controlClass}
                >
                  <ChevronLeft
                    aria-hidden="true"
                    className="size-5"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    selectSlide(activeIndex + 1)
                  }
                  aria-label={labels.next[locale]}
                  className={controlClass}
                >
                  <ChevronRight
                    aria-hidden="true"
                    className="size-5"
                  />
                </button>
              </>
            )}

            {HOME_HERO_CONFIG.showPauseControl &&
              !reducedMotion && (
                <button
                  type="button"
                  onClick={() =>
                    setPaused((current) => !current)
                  }
                  aria-label={
                    paused
                      ? labels.play[locale]
                      : labels.pause[locale]
                  }
                  className={controlClass}
                >
                  {paused ? (
                    <Play
                      aria-hidden="true"
                      className="size-4"
                    />
                  ) : (
                    <Pause
                      aria-hidden="true"
                      className="size-4"
                    />
                  )}
                </button>
              )}
          </div>

          {/* Slide indicators */}

          {HOME_HERO_CONFIG.showIndicators && (
            <div className="flex flex-wrap items-center justify-center">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`${labels.slide[locale]} ${index + 1}`}
                  aria-current={
                    index === activeIndex
                      ? "true"
                      : undefined
                  }
                  onClick={() => selectSlide(index)}
                  className="flex size-6 items-center justify-center rounded-full sm:size-8"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full",
                      "transition-all duration-300",

                      index === activeIndex
                        ? "w-5 bg-brand-gold"
                        : "w-1.5 bg-white/50"
                    )}
                  />
                </button>
              ))}
            </div>
          )}

          {HOME_HERO_CONFIG.showSlideCounter && (
            <div
              aria-hidden="true"
              className="flex items-baseline gap-2 font-serif"
            >
              <span className="text-2xl text-brand-gold-light">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>

              <span className="text-sm text-slate-300">
                / {String(count).padStart(2, "0")}
              </span>
            </div>
          )}

        </Container>
      </div>
    </section>
  );
}
