
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";

import {
  Bot,
  X,
  Send,
  LoaderCircle,
  AlertCircle,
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

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const t = useCallback(
    (en: string, fr: string) => (isFrench ? fr : en),
    [isFrench],
  );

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

  function resetConversation() {
    setMessages([]);
    setInput("");
    setError("");
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) {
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

    setMessages((current) => [
      ...current,
      userMessage,
    ]);

    const history = messages
      .slice(-MAX_HISTORY_MESSAGES)
      .map((item) => ({
        role: item.role,
        content: item.content,
      }));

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
        }),
      });

      const result: unknown = await response
        .json()
        .catch(() => null);

      if (
        typeof result !== "object" ||
        result === null ||
        !("message" in result) ||
        typeof result.message !== "string"
      ) {
        throw new Error(
          t(
            "The assistant returned an invalid response. Please try again.",
            "L'assistant a renvoyé une réponse invalide. Veuillez réessayer.",
          ),
        );
      }

      if (!response.ok || !("ok" in result) || result.ok !== true) {
        throw new Error(result.message);
      }

      const sources =
        "sources" in result && Array.isArray(result.sources)
          ? result.sources.filter(
              (
                source,
              ): source is {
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
      setError(
        caught instanceof Error
          ? caught.message
          : t(
              "Something went wrong. Please try again.",
              "Une erreur s'est produite. Veuillez réessayer.",
            ),
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <>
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
          hover:scale-105 hover:bg-brand-green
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
                hover:text-white disabled:opacity-40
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
                              <li
                                key={`${source.href}-${index}`}
                              >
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
                  setError("");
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
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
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
                disabled={loading || !input.trim()}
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
                  rounded-lg bg-brand-gold text-brand-navy
                  shadow-sm transition
                  hover:bg-brand-navy hover:text-white
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-brand-gold
                  disabled:cursor-not-allowed
                  disabled:opacity-50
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
