"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, RotateCcw, SendHorizontal, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { faqs } from "@/data/faqs";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";
import { formatPrice } from "@/lib/format";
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
    text: "Hi there. Looking for a printer for home, studio, or office use? Tell me what you print most often, or pick a topic below.",
    links: [
      { label: "Browse all printers", href: "/shop" },
      { label: "Send a product enquiry", href: "/contact" },
    ],
  },
];

const QUICK_PROMPTS = [
  "Help me choose a printer",
  "Inkjet vs. laser",
  "Ink tank models",
  "Shipping & returns",
];

function buildReply(rawInput: string): ChatMessage {
  const q = rawInput.trim().toLowerCase();
  const id = nextMessageId("bot");

  const matchedProduct = products.find(
    (p) =>
      q.includes(p.modelNumber.toLowerCase()) ||
      q.includes(p.id.toLowerCase()) ||
      q.includes(p.name.toLowerCase())
  );
  if (matchedProduct) {
    return {
      id,
      sender: "assistant",
      text: `${matchedProduct.name} (${matchedProduct.modelNumber}) uses ${matchedProduct.printTechnology} at ${formatPrice(matchedProduct.price)} (demo pricing) — ${matchedProduct.printSpeed}, ${matchedProduct.duplexSupport ? "automatic duplex" : "single-sided"}, with ${matchedProduct.connectivity.slice(0, 2).join(" and ")}.`,
      links: [
        { label: `View ${matchedProduct.name}`, href: `/product/${matchedProduct.slug}` },
        {
          label: "Enquire about this model",
          href: `/contact?product=${encodeURIComponent(matchedProduct.slug)}`,
        },
      ],
    };
  }

  if (q.includes("ink tank") || q.includes("tank") || q.includes("high volume") || q.includes("refill")) {
    const cat = categories.find((c) => c.slug === "ink-tank-printers");
    const tankModels = products.filter((p) => p.category === "ink-tank-printers");
    return {
      id,
      sender: "assistant",
      text: `${cat?.editorialIntro ?? "Ink tank printers use refillable reservoirs for sustained volume."} Models start at ${formatPrice(Math.min(...tankModels.map((m) => m.price)))} (demo).`,
      links: [
        { label: "Ink Tank Printers", href: "/shop/category/ink-tank-printers" },
        ...tankModels.slice(0, 2).map((m) => ({
          label: m.name,
          href: `/product/${m.slug}`,
        })),
      ],
    };
  }

  if (q.includes("laser") || q.includes("toner") || q.includes("monochrome") || q.includes("office")) {
    const laserModels = products.filter((p) => p.category === "laser-printers");
    return {
      id,
      sender: "assistant",
      text: `Laser models deliver fast, crisp text (26–40 ppm) with dry toner that won't dry out between jobs. Options include ${laserModels.map((m) => m.name).join(", ")}.`,
      links: [{ label: "Laser Printers", href: "/shop/category/laser-printers" }],
    };
  }

  if (q.includes("all-in-one") || q.includes("scan") || q.includes("copy") || q.includes("adf") || q.includes("multifunction")) {
    return {
      id,
      sender: "assistant",
      text: "Our All-in-One series combines printing, flatbed scanning, and copying—with 50-sheet automatic document feeders on the M480 and M690.",
      links: [
        { label: "All-in-One Printers", href: "/shop/category/all-in-one-printers" },
        { label: "Filter multifunction models", href: "/shop?multifunction=1" },
      ],
    };
  }

  if (q.includes("inkjet") && !q.includes("laser")) {
    return {
      id,
      sender: "assistant",
      text: "Inkjet printers are compact, color-accurate units suited for home offices, photo media, and wide-format layouts up to A3+.",
      links: [{ label: "Inkjet Printers", href: "/shop/category/inkjet-printers" }],
    };
  }

  if (q.includes("vs") || q.includes("difference") || q.includes("compare")) {
    const techFaq = faqs.find((f) => f.id === "faq-inkjet-vs-laser");
    return {
      id,
      sender: "assistant",
      text:
        techFaq?.answer ??
        "Inkjet systems excel at color gradients and photos, while laser printers fuse dry toner for faster crisp text and idle reliability.",
      links: [
        { label: "Read full FAQ", href: "/faq" },
        { label: "Compare all printers", href: "/shop" },
      ],
    };
  }

  if (q.includes("choose") || q.includes("help") || q.includes("recommend") || q.includes("which")) {
    return {
      id,
      sender: "assistant",
      text: "For occasional home color documents, look at the C140 Inkjet ($149 demo). For fast monochrome office text, choose the L210 Laser ($199 demo). For frequent color volume, the T300 Ink Tank ($239 demo) keeps refills simple.",
      links: [
        { label: "Open buying guide", href: "/#buying-assistance" },
        { label: "Browse full catalogue", href: "/shop" },
      ],
    };
  }

  if (q.includes("ship") || q.includes("deliver") || q.includes("return") || q.includes("refund")) {
    return {
      id,
      sender: "assistant",
      text: `Placeholder demo policies: ${siteConfig.company.shippingSummary} Eligible hardware carries a placeholder ${siteConfig.company.returnWindowDays}-day return window.`,
      links: [
        { label: "Shipping Policy (Draft)", href: "/shipping-policy" },
        { label: "Return Policy (Draft)", href: "/return-policy" },
      ],
    };
  }

  if (q.includes("wireless") || q.includes("wifi") || q.includes("wi-fi") || q.includes("duplex") || q.includes("a3")) {
    return {
      id,
      sender: "assistant",
      text: "All 12 demonstration models include wireless connectivity, and 11 support automatic two-sided printing. For wide A3+ sheets, check the Printform C320 Wide Format.",
      links: [
        { label: "Filter duplex printers", href: "/shop?duplex=1" },
        { label: "Printform C320 Wide Format", href: "/product/printform-c320-wide-format" },
      ],
    };
  }

  if (q.includes("contact") || q.includes("human") || q.includes("agent") || q.includes("email") || q.includes("phone")) {
    return {
      id,
      sender: "assistant",
      text: `Live agent messaging isn't connected in this frontend demo. You can preview a hardware enquiry on our Contact page or reach ${siteConfig.contact.email}.`,
      links: [{ label: "Open Contact Page", href: "/contact" }],
    };
  }

  return {
    id,
    sender: "assistant",
    text: "I can help compare our 12 printer models, explain inkjet vs. laser specs, or point you to draft shipping and return policies.",
    links: [
      { label: "Browse all printers", href: "/shop" },
      { label: "View FAQs", href: "/faq" },
      { label: "Contact enquiry", href: "/contact" },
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
          ? "fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 hidden md:flex flex-col items-end"
          : "fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end"
      }
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="printform-live-chat-panel"
            role="dialog"
            aria-label="Printform Support"
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[368px] bg-white border border-[#E2E6E9] rounded-[12px] shadow-[0_16px_44px_rgba(24,35,45,0.14)] overflow-hidden flex flex-col max-h-[min(520px,calc(100vh-7rem))]"
          >
            {/* Clean Light Retail Header */}
            <div className="bg-white px-4 py-3.5 border-b border-[#E2E6E9] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Image
                  src="/images/brand/printform-logo.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[14.5px] font-semibold tracking-[-0.01em] text-[#18232D] truncate">
                    {siteConfig.brandName} Support
                  </h2>
                  <p className="text-[11.5px] text-[#64748B] flex items-center gap-1.5 truncate">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#315D7D] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Product &amp; order guide · Demo</span>
                  </p>
                </div>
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

              {/* Inline Quick Prompts on Fresh Thread */}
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
                  Ask a question about Printform printers
                </label>
                <input
                  id="live-chat-input"
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Write a message..."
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

      {/* Clean Circular Retail Support Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={isOpen ? handleClose : handleOpen}
        aria-expanded={isOpen}
        aria-controls="printform-live-chat-panel"
        aria-label={isOpen ? "Close support chat" : "Open Printform support chat"}
        className="w-13 h-13 rounded-full bg-[#18232D] hover:bg-[#253341] text-white shadow-[0_8px_24px_rgba(24,35,45,0.22)] inline-flex items-center justify-center transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.95] cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <ChatLogoIcon className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
