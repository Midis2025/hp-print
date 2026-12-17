"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, RotateCcw, SendHorizontal, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { ChatLogoIcon } from "@/components/chat/ChatLogoIcon";

interface ChatLink {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  links?: ChatLink[];
}

let messageCounter = 0;
function nextMessageId(prefix: string): string {
  messageCounter += 1;
  return `${prefix}-${messageCounter}`;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "assistant",
    text: "Hi there. Need help with printer setup, Wi-Fi connectivity, offline errors, or drivers? Ask a question or choose a topic below.",
    links: [
      { label: "Browse support services", href: "/services" },
      { label: "Submit a support request", href: "/support-request" },
    ],
  },
];

const QUICK_PROMPTS = [
  "Printer showing offline",
  "Wi-Fi setup help",
  "Driver installation",
  "Scanner not working",
];

function buildReply(rawInput: string): ChatMessage {
  const q = rawInput.trim().toLowerCase();
  const id = nextMessageId("bot");

  if (q.includes("offline") || q.includes("not responding")) {
    const svc = services.find((s) => s.slug === "printer-offline-issues");
    return {
      id,
      sender: "assistant",
      text:
        svc?.shortDescription ??
        "Check power, confirm 'Use Printer Offline' is unchecked in your print queue, and verify your printer shares the same Wi-Fi network.",
      links: [
        { label: "Printer Offline Guide", href: "/troubleshooting/printer-offline" },
        { label: "Request Offline Support", href: "/support-request?issue=printer-offline-issues" },
      ],
    };
  }

  if (q.includes("wifi") || q.includes("wi-fi") || q.includes("wireless") || q.includes("connect")) {
    return {
      id,
      sender: "assistant",
      text: "Ensure your computer and printer share the exact same Wi-Fi network (avoid guest SSIDs), check 2.4 GHz compatibility, and print a network status sheet from the printer panel.",
      links: [
        { label: "Wireless Printer Setup", href: "/services/wireless-printer-setup" },
        { label: "Wi-Fi Troubleshooting Guide", href: "/troubleshooting/wifi-connection-failures" },
      ],
    };
  }

  if (q.includes("driver") || q.includes("software") || q.includes("install") || q.includes("setup")) {
    return {
      id,
      sender: "assistant",
      text: "Verify your exact OS version and download official drivers directly from your printer manufacturer's website. Remove stale duplicate queues before reinstalling.",
      links: [
        { label: "Printer Setup Guide", href: "/printer-setup" },
        { label: "Driver Installation Support", href: "/services/driver-installation" },
      ],
    };
  }

  if (q.includes("scan") || q.includes("adf") || q.includes("multifunction")) {
    return {
      id,
      sender: "assistant",
      text: "Test scanning with Windows Scan or macOS Image Capture to isolate software issues, and confirm the full manufacturer scan package is installed if Scan-to-Computer is missing.",
      links: [
        { label: "Scanner Configuration", href: "/services/scanner-configuration" },
        { label: "Scanner Errors Guide", href: "/troubleshooting/scanner-errors" },
      ],
    };
  }

  if (q.includes("jam") || q.includes("paper") || q.includes("feed")) {
    return {
      id,
      sender: "assistant",
      text: "Unplug the printer before opening rear doors, pull jammed sheets gently in the feed direction, fan fresh paper, and align the side tray guides cleanly.",
      links: [
        { label: "Paper Jams Guide", href: "/troubleshooting/paper-jams" },
        { label: "General Troubleshooting", href: "/services/general-troubleshooting" },
      ],
    };
  }

  if (q.includes("quality") || q.includes("streak") || q.includes("faded") || q.includes("smudge") || q.includes("color")) {
    return {
      id,
      sender: "assistant",
      text: "Print a Nozzle Check or Diagnostic page from the printer menu, verify ink or toner levels, and run one Printhead Cleaning or Alignment cycle if lines appear uneven.",
      links: [
        { label: "Print Quality Issues", href: "/services/print-quality-issues" },
        { label: "Poor Print Quality Guide", href: "/troubleshooting/poor-print-quality" },
      ],
    };
  }

  if (q.includes("official") || q.includes("hp") || q.includes("affiliated") || q.includes("warranty")) {
    const faq = faqs.find((f) => f.id === "faq-independent");
    return {
      id,
      sender: "assistant",
      text: faq?.answer ?? siteConfig.independentDisclosure,
      links: [
        { label: "About HP-Print", href: "/about" },
        { label: "Service Disclaimer", href: "/service-disclaimer" },
      ],
    };
  }

  if (q.includes("contact") || q.includes("request") || q.includes("human") || q.includes("support")) {
    return {
      id,
      sender: "assistant",
      text: "You can submit a detailed support request with your printer manufacturer, model, OS, and connection type, or send a general enquiry through our Contact page.",
      links: [
        { label: "Submit Support Request", href: "/support-request" },
        { label: "Contact HP-Print", href: "/contact" },
      ],
    };
  }

  return {
    id,
    sender: "assistant",
    text: "I can point you to setup instructions, Wi-Fi and driver troubleshooting guides, or our support request form.",
    links: [
      { label: "Troubleshooting Guides", href: "/troubleshooting" },
      { label: "Printer Setup Guide", href: "/printer-setup" },
      { label: "Submit Support Request", href: "/support-request" },
    ],
  };
}

export function LiveChatWidget() {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const hasRespondedToCookies = useConsentStore((s) => s.hasResponded);
  const isConsentModalOpen = useConsentStore((s) => s.isModalOpen);

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const hasAutoOpenedRef = useRef(false);

  useEffect(() => {
    if (!hydrated || hasAutoOpenedRef.current) return;

    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
    const isCookieBannerBlockingMobile =
      isMobileViewport && (!hasRespondedToCookies || isConsentModalOpen);

    if (isCookieBannerBlockingMobile) {
      return;
    }

    const delay = prefersReduced ? 80 : 400;
    const timer = setTimeout(() => {
      hasAutoOpenedRef.current = true;
      setIsOpen(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [hydrated, hasRespondedToCookies, isConsentModalOpen, prefersReduced]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }, [messages, isOpen, prefersReduced]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  function handleOpen() {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 60);
  }

  function sendPrompt(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: nextMessageId("user"),
      sender: "user",
      text: trimmed,
    };
    const reply = buildReply(trimmed);
    setMessages((prev) => [...prev, userMsg, reply]);
    setInputValue("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendPrompt(inputValue);
  }

  function handleReset() {
    setMessages(INITIAL_MESSAGES);
    setInputValue("");
  }

  if (!hydrated) return null;

  const isMobileCookieVisible = !hasRespondedToCookies && !isConsentModalOpen;

  return (
    <div
      className={
        isMobileCookieVisible
          ? "fixed bottom-[calc(1rem+var(--mobile-call-bar-offset,0px))] right-4 md:bottom-6 md:right-6 z-40 hidden md:flex flex-col items-end"
          : "fixed bottom-[calc(1rem+var(--mobile-call-bar-offset,0px))] right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end"
      }
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="hp-print-support-chat-panel"
            role="dialog"
            aria-label="HP-Print Support Guide"
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[368px] bg-white border border-[#E2E6E9] rounded-[12px] shadow-[0_16px_44px_rgba(24,35,45,0.14)] overflow-hidden flex flex-col max-h-[min(520px,calc(100vh-7rem))]"
          >
            {/* Clean White Retail Header with Neutral HP-Print Wordmark */}
            <div className="bg-white px-4 py-3.5 border-b border-[#E2E6E9] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-[family-name:var(--font-manrope)] text-[14.5px] font-semibold tracking-[-0.015em] text-[#18232D] truncate">
                  {siteConfig.brandName} Support
                </h2>
                <p className="text-[11.5px] text-[#64748B] flex items-center gap-1.5 truncate">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#315D7D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Independent troubleshooting guide · Demo</span>
                </p>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="New conversation"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-[6px] text-[#64748B] hover:text-[#18232D] hover:bg-[#F4F6F8] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Minimize support chat"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-[6px] text-[#64748B] hover:text-[#18232D] hover:bg-[#F4F6F8] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Conversation Feed */}
            <div className="flex-1 overflow-y-auto bg-[#F8F9F7] px-4 py-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={msg.sender === "user" ? "flex justify-end" : "flex justify-start"}
                >
                  <div
                    className={
                      msg.sender === "user"
                        ? "max-w-[82%] bg-[#315D7D] text-white rounded-[10px] rounded-br-[2px] px-3.5 py-2.5 text-[13.5px] leading-relaxed"
                        : "max-w-[90%] bg-white border border-[#E2E6E9] text-[#18232D] rounded-[10px] rounded-tl-[2px] px-3.5 py-3 text-[13.5px] leading-relaxed"
                    }
                  >
                    <p>{msg.text}</p>

                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-[#E2E6E9]/80 flex flex-col gap-1.5">
                        {msg.links.map((link) => (
                          <Link
                            key={`${msg.id}-${link.href}-${link.label}`}
                            href={link.href}
                            className="inline-flex items-center justify-between gap-2 text-[12.5px] font-medium text-[#315D7D] hover:text-[#18232D] transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendPrompt(prompt)}
                      className="px-3 py-1.5 text-[12px] font-medium text-[#18232D] bg-white border border-[#E2E6E9] hover:border-[#315D7D] hover:text-[#315D7D] rounded-full transition-colors duration-[180ms] cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Integrated Message Composer */}
            <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-[#E2E6E9]">
              <div className="flex items-center gap-2 bg-[#F4F6F8] border border-[#E2E6E9] rounded-[8px] pl-3 pr-1.5 py-1 transition-[border-color,background-color] duration-[180ms] focus-within:bg-white focus-within:border-[#315D7D]">
                <label htmlFor="live-chat-input" className="sr-only">
                  Ask a printer support question
                </label>
                <input
                  id="live-chat-input"
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Describe your printer issue..."
                  className="flex-1 h-8 bg-transparent text-[13.5px] text-[#18232D] placeholder:text-[#64748B] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!inputValue.trim()}
                  className="w-8 h-8 bg-[#315D7D] hover:bg-[#254861] disabled:bg-transparent disabled:text-[#94A3B8] disabled:cursor-not-allowed text-white rounded-[6px] inline-flex items-center justify-center transition-colors duration-[180ms] cursor-pointer shrink-0"
                >
                  <SendHorizontal className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Circular Support Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={isOpen ? handleClose : handleOpen}
        aria-expanded={isOpen}
        aria-controls="hp-print-support-chat-panel"
        aria-label={isOpen ? "Close support chat" : "Open HP-Print support chat"}
        className="w-13 h-13 rounded-full bg-[#18232D] hover:bg-[#253341] text-white shadow-[0_8px_24px_rgba(24,35,45,0.22)] inline-flex items-center justify-center transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.95] cursor-pointer"
      >
        {isOpen ? <X className="w-5 h-5" /> : <ChatLogoIcon className="w-6 h-6" />}
      </button>
    </div>
  );
}
