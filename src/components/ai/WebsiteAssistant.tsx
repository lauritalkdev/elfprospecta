
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import Script from "next/script";
import Link from "next/link";

import {
  Bot,
  X,
  Send,
  LoaderCircle,
  AlertCircle,
  ShieldCheck,
  RotateCcw,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

import type { Locale } from "@/config/locales";
import { cn } from "@/lib/utils";

const CHAT_ENDPOINT = "/api/chat";
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 6;

type ChatRole = "user" | "model";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  sources?: Array<{
    title: string;
    href: string;
  }>;
};



type TurnstileWidgetOptions = {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "flexible";
  callback: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
};

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: TurnstileWidgetOptions,
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

function getTurnstile(): TurnstileApi | undefined {
  return window.turnstile as unknown as TurnstileApi | undefined;
}

interface WebsiteAssistantProps {
  locale: Locale;
}

export default function WebsiteAssistant({
  locale,
}: WebsiteAssistantProps) {
  const isFrench = locale === "fr";

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileScriptReady, setTurnstileScriptReady] =
    useState(false);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileConfigurationMissing = !turnstileSiteKey;

  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetRef = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const t = useCallback(
    (en: string, fr: string) => (isFrench ? fr : en),
    [isFrench],
  );

  const resetTurnstile = useCallback(() => {
    setTurnstileToken("");
    setTurnstileReady(false);

    if (
      getTurnstile() &&
      turnstileWidgetRef.current
    ) {
      getTurnstile()?.reset(turnstileWidgetRef.current);
    }
  }, []);

  useEffect(() => {
    if (
      !open ||
      !turnstileScriptReady ||
      !turnstileContainerRef.current ||
      !getTurnstile() ||
      turnstileWidgetRef.current
    ) {
      return;
    }

    if (!turnstileSiteKey) {
      return;
    }

    turnstileWidgetRef.current =
      getTurnstile()!.render(
        turnstileContainerRef.current,
        {
          sitekey: turnstileSiteKey,
          theme: "light",
          size: "flexible",

          callback: (token: string) => {
            setTurnstileToken(token);
            setTurnstileReady(true);
            setError("");
          },

          "expired-callback": () => {
            setTurnstileToken("");
            setTurnstileReady(false);
          },

          "error-callback": () => {
            setTurnstileToken("");
            setTurnstileReady(false);

            setError(
              t(
                "Security verification failed. Please try again.",
                "La vérification de sécurité a échoué. Veuillez réessayer.",
              ),
            );
          },
        },
      );

    return () => {
      if (
        getTurnstile() &&
        turnstileWidgetRef.current
      ) {
        getTurnstile()?.remove(
          turnstileWidgetRef.current,
        );

        turnstileWidgetRef.current = null;
      }

      setTurnstileToken("");
      setTurnstileReady(false);
    };
  }, [open, turnstileScriptReady, turnstileSiteKey, t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const resetConversation = () => {
    setMessages([]);
    setInput("");
    setError("");
    resetTurnstile();
  };

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const message = input.trim();

    if (
      !message ||
      loading ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return;
    }

    if (!turnstileToken) {
      setError(
        t(
          "Please complete the security verification before sending.",
          "Veuillez compléter la vérification de sécurité avant l'envoi.",
        ),
      );
      return;
    }

    setError("");
    setLoading(true);
    setInput("");

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    const updatedMessages = [
      ...messages,
      userMessage,
    ];

    setMessages(updatedMessages);

    const history = messages
      .slice(-MAX_HISTORY_MESSAGES)
      .map((item) => ({
        role: item.role,
        content: item.content,
      }));

    const token = turnstileToken;

    resetTurnstile();

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({
          message,
          locale,
          history,
          turnstileToken: token,
        }),
      });

      const result: unknown =
        await response.json().catch(() => null);

      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("ok" in result) ||
        result.ok !== true ||
        !("message" in result) ||
        typeof result.message !== "string"
      ) {
        const apiMessage =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : t(
                "The assistant could not respond. Please try again.",
                "L'assistant n'a pas pu répondre. Veuillez réessayer.",
              );

        throw new Error(apiMessage);
      }

      const sources =
        "sources" in result &&
        Array.isArray(result.sources)
          ? result.sources.filter(
              (source): source is {
                title: string;
                href: string;
              } =>
                typeof source === "object" &&
                source !== null &&
                "title" in source &&
                typeof source.title === "string" &&
                "href" in source &&
                typeof source.href === "string",
            )
          : [];

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "model",
        content: result.message,
        sources,
      };

      setMessages((current) => [
        ...current,
        assistantMessage,
      ]);
    } catch (caught) {
      const message =
        caught instanceof Error
          ? caught.message
          : t(
              "An unexpected error occurred. Please try again.",
              "Une erreur inattendue s'est produite. Veuillez réessayer.",
            );

      setError(message);

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "model",
          content: t(
            "I couldn't complete that request. Please try again after completing the security verification.",
            "Je n'ai pas pu traiter cette demande. Veuillez réessayer après avoir complété la vérification de sécurité.",
          ),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setTurnstileScriptReady(true)}
      />

      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={
          open
            ? t("Close website assistant", "Fermer l'assistant")
            : t("Open website assistant", "Ouvrir l'assistant")
        }
        aria-expanded={open}
        className="
          fixed bottom-6 right-6 z-50
          flex size-14 items-center justify-center
          rounded-full bg-brand-navy text-white
          shadow-xl transition-all duration-200
          hover:bg-brand-green hover:scale-105
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-brand-gold
        "
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <MessageCircle
            aria-hidden="true"
            className="size-6"
          />
        )}
      </button>

      {/* Chat window */}
      {open && (
        <section
          aria-label={t(
            "ELF-PROSPECTA website assistant",
            "Assistant du site ELF-PROSPECTA",
          )}
          className="
            fixed bottom-24 right-4 z-50
            flex h-[min(620px,calc(100dvh-8rem))]
            w-[min(420px,calc(100vw-2rem))]
            flex-col overflow-hidden
            rounded-2xl border border-border
            bg-white shadow-2xl
          "
        >
          {/* Header */}
          <header className="flex items-center justify-between bg-brand-navy px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-white/10">
                <Bot
                  aria-hidden="true"
                  className="size-5"
                />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  ELF-PROSPECTA Assistant
                </h2>

                <p className="mt-1 text-xs text-white/70">
                  {t(
                    "Corporate information assistant",
                    "Assistant d'information institutionnelle",
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetConversation}
              disabled={loading}
              aria-label={t(
                "Reset conversation",
                "Réinitialiser la conversation",
              )}
              title={t(
                "Reset conversation",
                "Réinitialiser la conversation",
              )}
              className="
                rounded-md p-2 text-white/80
                transition hover:bg-white/10
                hover:text-white
                disabled:opacity-40
              "
            >
              <RotateCcw
                aria-hidden="true"
                className="size-4"
              />
            </button>
          </header>

          {/* Messages */}
          <div
            className="flex-1 space-y-4 overflow-y-auto bg-surface-soft p-4"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.length === 0 && (
              <div className="rounded-xl border border-border bg-white p-4">
                <div className="mb-3 flex size-9 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy">
                  <Bot
                    aria-hidden="true"
                    className="size-5"
                  />
                </div>

                <p className="text-sm font-semibold text-brand-navy">
                  {t(
                    "Welcome to ELF-PROSPECTA",
                    "Bienvenue chez ELF-PROSPECTA",
                  )}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {t(
                    "I can help you explore our published company information, services, investment approach, governance, and partnership opportunities.",
                    "Je peux vous aider à découvrir nos informations institutionnelles publiées, nos services, notre approche d'investissement, notre gouvernance et nos opportunités de partenariat.",
                  )}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                  {t(
                    "Ask a question to get started.",
                    "Posez une question pour commencer.",
                  )}
                </p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex",
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed",
                    message.role === "user"
                      ? "bg-brand-navy text-white"
                      : "border border-border bg-white text-text-primary",
                  )}
                >
                  <p className="whitespace-pre-wrap break-words">
                    {message.content}
                  </p>

                  {message.sources &&
                    message.sources.length > 0 && (
                      <div className="mt-3 border-t border-border pt-3">
                        <p className="mb-2 text-xs font-semibold text-brand-navy">
                          {t(
                            "Website sources",
                            "Sources du site",
                          )}
                        </p>

                        <ul className="space-y-2">
                          {message.sources.map(
                            (source, index) => (
                              <li key={`${source.href}-${index}`}>
                                <Link
                                  href={source.href}
                                  onClick={() => setOpen(false)}
                                  className="
                                    inline-flex items-start
                                    gap-1.5 text-xs
                                    font-medium text-brand-green
                                    underline underline-offset-2
                                    hover:text-brand-navy
                                  "
                                >
                                  <ExternalLink
                                    aria-hidden="true"
                                    className="mt-0.5 size-3 shrink-0"
                                  />

                                  <span>{source.title}</span>
                                </Link>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm text-text-secondary">
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />

                  {t(
                    "Preparing a response...",
                    "Préparation de la réponse...",
                  )}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Turnstile configuration feedback */}
          {turnstileConfigurationMissing && (
            <div
              role="alert"
              className="flex items-start gap-2 border-t border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900"
            >
              <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
              <p>
                {t(
                  "Security verification is not configured.",
                  "La vérification de sécurité n'est pas configurée.",
                )}
              </p>
            </div>
          )}

          {/* Error feedback */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 border-t border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
            >
              <AlertCircle
                aria-hidden="true"
                className="size-4 shrink-0"
              />

              <p>{error}</p>
            </div>
          )}

          {/* Security and privacy */}
          <div className="border-t border-border bg-white px-4 pt-3">
            <div className="flex items-start gap-2 text-[11px] leading-relaxed text-text-secondary">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand-green"
              />

              <p>
                {t(
                  "AI-generated responses based on published website information. Please do not submit confidential or sensitive information.",
                  "Réponses générées par IA à partir des informations publiées sur le site. Veuillez ne pas soumettre d'informations confidentielles ou sensibles.",
                )}
              </p>
            </div>

            {/* Turnstile verification */}
            <div className="mt-2 flex justify-center">
              <div ref={turnstileContainerRef} />
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-border bg-white p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => {
                  setInput(
                    event.target.value.slice(
                      0,
                      MAX_MESSAGE_LENGTH,
                    ),
                  );
                }}
                disabled={loading}
                rows={2}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder={t(
                  "Ask about ELF-PROSPECTA...",
                  "Posez une question sur ELF-PROSPECTA...",
                )}
                aria-label={t(
                  "Your message",
                  "Votre message",
                )}
                className="
                  min-h-12 max-h-28 flex-1 resize-none
                  rounded-lg border border-border
                  bg-white px-3 py-2.5 text-sm
                  text-text-primary
                  placeholder:text-text-secondary/70
                  focus:border-brand-navy
                  focus:outline-none focus:ring-1
                  focus:ring-brand-navy
                  disabled:opacity-60
                "
              />

              <button
                type="submit"
                disabled={
                  loading ||
                  !input.trim() ||
                  !turnstileReady ||
                  !turnstileToken
                }
                aria-label={t(
                  "Send message",
                  "Envoyer le message",
                )}
                title={t(
                  "Send message",
                  "Envoyer le message",
                )}
                className="
                  flex size-11 shrink-0
                  items-center justify-center
                  rounded-lg bg-brand-navy text-white
                  transition hover:bg-brand-green
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-brand-gold
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                {loading ? (
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-5 animate-spin"
                  />
                ) : (
                  <Send
                    aria-hidden="true"
                    className="size-5"
                  />
                )}
              </button>
            </div>

            <p className="mt-2 text-right text-[10px] text-text-secondary">
              {input.length}/{MAX_MESSAGE_LENGTH}
            </p>
          </form>
        </section>
      )}
    </>
  );
}