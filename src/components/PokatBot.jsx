import { useState, useRef, useEffect } from "react";
import { Bot, MessageCircle, X, Send, User, LoaderCircle } from "lucide-react";
import { buildWhatsAppUrl, umkmInfo } from "../data/menuData.js";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:5000/api/chat" : "/api/chat");
const REQUEST_TIMEOUT_MS = 15000;

const QUICK_REPLIES = [
  "Menu favorit apa?",
  "Jam buka & lokasi?",
  "Cara pesan lewat WA?",
];

const WELCOME_MESSAGE = {
  role: "bot",
  text: `Halo! 👋 Selamat datang di ${umkmInfo.name}. Ada yang ingin kamu ketahui tentang menu, jam buka, atau cara pemesanan?`,
};

const FALLBACK_MESSAGE =
  "Maaf ya, sepertinya PokatBot sedang mengalami gangguan koneksi. 😅 Kamu tetap bisa bertanya atau melakukan pemesanan langsung melalui WhatsApp Dewi Sasmita.";

function PokatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Auto-scroll setiap pesan berubah atau loading muncul.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  // Fokus otomatis ke input saat popup dibuka & dukung tombol Escape untuk menutup.
  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Batalkan request yang masih berjalan jika komponen di-unmount.
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Mengirim pesan ke backend.
  const sendMessage = async (messageText) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isLoading) return;

    // Kirim riwayat percakapan nyata saja (tanpa sapaan awal statis & pesan error).
    const conversationHistory = messages
      .slice(1)
      .filter((msg) => !msg.isError)
      .map(({ role, text }) => ({ role, text }));

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: trimmedMessage,
      },
    ]);
    setInput("");
    setIsLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS,
    );

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmedMessage,
          history: conversationHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      if (
        !data.success ||
        typeof data.reply !== "string" ||
        !data.reply.trim()
      ) {
        throw new Error("Respons backend tidak valid.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "bot",
          text: data.reply,
        },
      ]);
    } catch (error) {
      if (error.name === "AbortError" && !abortControllerRef.current) {
        return;
      }

      console.error("PokatBot API Error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "bot",
          text: FALLBACK_MESSAGE,
          isError: true,
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      abortControllerRef.current = null;
      setIsLoading(false);
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  // Submit dari form input.
  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  // Quick reply menggunakan mekanisme pengiriman yang sama.
  const handleQuickReply = (question) => {
    sendMessage(question);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {isOpen && (
        <section
          id="pokatbot-panel"
          role="dialog"
          aria-label="Percakapan dengan PokatBot"
          aria-modal="false"
          className="glass flex max-h-[min(640px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-[400px] origin-bottom-right flex-col overflow-hidden rounded-3xl bg-canvas/95 shadow-xl shadow-forest/10"
        >
          {/* HEADER */}
          <header className="flex shrink-0 items-center justify-between gap-3 bg-forest px-5 py-4 text-canvas">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/15">
                <Bot className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <h2 className="truncate font-display text-lg leading-tight">
                  PokatBot
                </h2>

                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-canvas/75">
                  <span className="size-1.5 rounded-full bg-lime-300" />
                  Asisten {umkmInfo.name}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup jendela PokatBot"
              className="grid size-9 shrink-0 place-items-center rounded-full text-canvas/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          {/* CHAT AREA */}
          <div
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-5"
            aria-live="polite"
            aria-relevant="additions"
          >
            {/* Welcome separator */}
            <div className="flex items-center justify-center gap-2 text-[11px] font-medium tracking-wide text-stone-400">
              <span className="h-px flex-1 bg-stone-200/80" />
              SELAMAT DATANG
              <span className="h-px flex-1 bg-stone-200/80" />
            </div>

            {/* CHAT MESSAGES */}
            {messages.map((message, index) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={`${index}-${message.role}`}
                  className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <span className="mb-1 grid size-8 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                      <Bot
                        className="size-4"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-sm ${
                      isUser
                        ? "rounded-br-md bg-forest text-canvas"
                        : "rounded-bl-md border border-forest/5 bg-white text-stone-700"
                    }`}
                  >
                    {!isUser && (
                      <p className="mb-1 text-xs font-semibold text-forest">
                        PokatBot
                      </p>
                    )}

                    <p className="whitespace-pre-wrap text-sm leading-relaxed">
                      {message.text}
                    </p>

                    {/* WhatsApp action ketika API gagal */}
                    {message.isError && (
                      <a
                        href={buildWhatsAppUrl(
                          "Halo Dewi Sasmita, saya ingin bertanya tentang Pokat Kocok Es Krim Juara.",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest px-3 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-forest-deep"
                      >
                        <MessageCircle
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        Hubungi via WhatsApp
                      </a>
                    )}
                  </div>

                  {isUser && (
                    <span className="mb-1 grid size-8 shrink-0 place-items-center rounded-xl bg-forest text-canvas">
                      <User className="size-4" aria-hidden="true" />
                    </span>
                  )}
                </div>
              );
            })}

            {/* QUICK REPLIES: hanya muncul sebelum percakapan dimulai */}
            {messages.length === 1 && !isLoading && (
              <div className="ml-10 flex flex-col items-start gap-2">
                <p className="text-[11px] font-medium text-stone-400">
                  Pertanyaan yang sering ditanyakan:
                </p>

                {QUICK_REPLIES.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => handleQuickReply(question)}
                    className="rounded-full border border-forest/15 bg-white/80 px-3.5 py-2 text-left text-xs font-medium text-forest transition-all hover:border-forest hover:bg-sage"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* LOADING INDICATOR */}
            {isLoading && (
              <div className="flex items-end gap-2">
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                  <Bot className="size-4" aria-hidden="true" />
                </span>

                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-forest/5 bg-white px-4 py-3 shadow-sm">
                  <LoaderCircle className="size-4 animate-spin text-forest" />

                  <span className="text-xs text-stone-500">
                    PokatBot sedang mengetik...
                  </span>
                </div>
              </div>
            )}

            {/* AUTO SCROLL TARGET */}
            <div ref={messagesEndRef} />
          </div>

          {/* FOOTER & INPUT */}
          <footer className="shrink-0 border-t border-stone-200/80 bg-white/65 p-4">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-2xl border border-forest/10 bg-canvas px-3 py-2 transition-colors focus-within:border-forest/40"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Tulis pesan kamu..."
                aria-label="Tulis pesan untuk PokatBot"
                disabled={isLoading}
                className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-stone-700 outline-none placeholder:text-stone-400 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Kirim pesan"
                className="grid size-9 shrink-0 place-items-center rounded-xl bg-forest text-canvas transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>

            {/* WHATSAPP ALTERNATIVE */}
            <a
              href={buildWhatsAppUrl(
                "Halo Dewi Sasmita, saya ingin bertanya tentang Pokat Kocok Es Krim Juara.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-stone-400 transition-colors hover:text-forest"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
              Ingin pesan langsung? Chat Dewi Sasmita via WhatsApp
            </a>
          </footer>
        </section>
      )}

      {/* FLOATING LAUNCHER */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="pokatbot-panel"
        aria-label={isOpen ? "Tutup PokatBot" : "Buka PokatBot"}
        className="glass grid size-14 place-items-center rounded-full p-1.5 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none sm:size-16"
      >
        <span className="grid size-full place-items-center rounded-full bg-forest text-canvas transition-colors hover:bg-forest-deep">
          {isOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Bot className="size-6" strokeWidth={1.5} aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}

export default PokatBot;
