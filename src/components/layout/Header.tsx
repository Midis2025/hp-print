"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { headerNavItems } from "@/config/navigation";
import { services } from "@/data/services";
import { cn } from "@/lib/format";
import { TollFreeContact } from "@/components/support/TollFreeContact";
import { EASE_OUT_EXPO, MOTION_DURATION } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  const [catOpenPath, setCatOpenPath] = useState<string | null>(null);
  const [searchOpenPath, setSearchOpenPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const isCatOpen = catOpenPath === pathname;
  const isSearchOpen = searchOpenPath === pathname;
  const isMobileMenuOpen = mobileMenuPath === pathname;

  const catDropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCatOpenPath(null);
        setSearchOpenPath(null);
        if (isMobileMenuOpen) {
          setMobileMenuPath(null);
          mobileTriggerRef.current?.focus();
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (catDropdownRef.current && !catDropdownRef.current.contains(e.target as Node)) {
        setCatOpenPath(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => mobileCloseBtnRef.current?.focus(), 40);
      return () => {
        document.body.style.overflow = "";
        clearTimeout(timer);
      };
    }
    document.body.style.overflow = "";
  }, [isMobileMenuOpen]);

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpenPath(null);
    if (trimmed) {
      router.push(`/services?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/services");
    }
  }

  return (
    <>
      <div className="bg-[#E8EDF1] border-b border-[#E2E6E9] text-[#18232D]">
        <div className="pf-container py-2 flex items-center justify-center text-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
          <span className="hidden lg:block" aria-hidden="true" />
          <p className="text-[12px] sm:text-[13px] leading-snug text-[#18232D]">
            {siteConfig.announcementText}
          </p>
          <TollFreeContact variant="header" className="hidden lg:inline-flex justify-self-end" />
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-[#E2E6E9]">
        <div className="pf-container h-16 md:h-[72px] flex items-center justify-between gap-4 xl:gap-6">
          {/* Left: Mobile Trigger + Neutral Text Wordmark */}
          <div className="flex items-center gap-1.5 lg:gap-3">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileMenuPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex shrink-0 items-center justify-center w-11 h-11 -ml-2.5 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7] transition-colors duration-[180ms]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 shrink-0 min-h-11 focus-visible:outline-2"
              aria-label={`${siteConfig.brandName} homepage`}
            >
              <span className="font-[family-name:var(--font-manrope)] text-[20px] font-bold tracking-[-0.03em] text-[#18232D]">
                {siteConfig.brandName}
              </span>
            </Link>
          </div>

          {/* Center: Support Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {headerNavItems.map((item) => {
              if (item.hasDropdown) {
                const isServicesActive = pathname.startsWith("/services");
                return (
                  <div
                    key={item.label}
                    ref={catDropdownRef}
                    className="relative"
                    onMouseEnter={() => setCatOpenPath(pathname)}
                    onMouseLeave={() => setCatOpenPath(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setCatOpenPath(isCatOpen ? null : pathname)}
                      aria-expanded={isCatOpen}
                      aria-haspopup="true"
                      className={cn(
                        "relative inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors duration-[250ms] cursor-pointer whitespace-nowrap after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#315D7D] after:origin-left after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isServicesActive
                          ? "text-[#315D7D] after:scale-x-100"
                          : "text-[#18232D] hover:text-[#315D7D] after:scale-x-0 hover:after:scale-x-100"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isCatOpen && "rotate-180"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {isCatOpen && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: MOTION_DURATION.nav, ease: EASE_OUT_EXPO }}
                          className="absolute left-0 top-full pt-1 w-80 z-50"
                        >
                          <div className="bg-white border border-[#E2E6E9] rounded-[4px] shadow-sm py-2">
                            <div className="px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#64748B]">
                              Support Services
                            </div>
                            {services.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                onClick={() => setCatOpenPath(null)}
                                className="block px-4 py-2 hover:bg-[#F8F9F7] transition-colors duration-150"
                              >
                                <div className="text-[14px] font-medium text-[#18232D]">
                                  {svc.title}
                                </div>
                                <div className="text-[12px] text-[#64748B] line-clamp-1">
                                  {svc.categoryLabel}
                                </div>
                              </Link>
                            ))}
                            <div className="mt-1 pt-1 border-t border-[#E2E6E9]">
                              <Link
                                href="/services"
                                onClick={() => setCatOpenPath(null)}
                                className="block px-4 py-2 text-[13px] font-medium text-[#315D7D] hover:bg-[#F8F9F7] transition-colors duration-150"
                              >
                                View All Support Services →
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[14px] font-medium transition-colors duration-[250ms] whitespace-nowrap after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#315D7D] after:origin-left after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "text-[#315D7D] after:scale-x-100"
                      : "text-[#18232D] hover:text-[#315D7D] after:scale-x-0 hover:after:scale-x-100"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search Support & Get Support CTA */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpenPath(isSearchOpen ? null : pathname)}
              aria-label={isSearchOpen ? "Close support search" : "Search support topics"}
              aria-expanded={isSearchOpen}
              className="inline-flex items-center justify-center gap-1.5 h-11 min-w-11 lg:h-9 lg:min-w-0 px-2.5 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7] hover:text-[#315D7D] transition-colors duration-[180ms] cursor-pointer"
            >
              {isSearchOpen ? (
                <X className="w-[18px] h-[18px]" />
              ) : (
                <Search className="w-[18px] h-[18px]" />
              )}
              <span className="hidden xl:inline text-[13px] font-medium">Search Support</span>
            </button>

            <Link
              href="/support-request"
              className="inline-flex items-center justify-center h-11 lg:h-9 px-3.5 sm:px-4 bg-[#315D7D] hover:bg-[#254861] text-white text-[13px] font-medium rounded-[4px] transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] whitespace-nowrap"
            >
              Get Support
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: MOTION_DURATION.nav, ease: EASE_OUT_EXPO }}
              className="border-t border-[#E2E6E9] bg-[#F8F9F7]"
            >
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                className="pf-container py-3 flex items-center gap-3"
              >
                <Search className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                <label htmlFor="header-support-search" className="sr-only">
                  Search support topics, printer errors, setup, or drivers
                </label>
                <input
                  id="header-support-search"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search support topics: offline, Wi-Fi, driver, scanner, paper jam..."
                  className="flex-1 min-w-0 bg-transparent text-[16px] md:text-[14px] text-[#18232D] placeholder:text-[#64748B] focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  className="inline-flex items-center h-11 md:h-9 px-4 text-[13px] font-medium bg-[#315D7D] text-white rounded-[4px] hover:bg-[#254861] transition-colors duration-[180ms] cursor-pointer"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 lg:hidden flex"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="fixed inset-0 bg-[#18232D]/40"
              onClick={() => {
                setMobileMenuPath(null);
                mobileTriggerRef.current?.focus();
              }}
              aria-hidden="true"
            />

            <motion.div
              initial={prefersReduced ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: "-100%" }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-xs bg-white h-full border-r border-[#E2E6E9] flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="h-16 px-5 border-b border-[#E2E6E9] flex items-center justify-between">
                  <span className="font-[family-name:var(--font-manrope)] text-[18px] font-bold tracking-[-0.025em] text-[#18232D]">
                    {siteConfig.brandName}
                  </span>
                  <button
                    ref={mobileCloseBtnRef}
                    type="button"
                    onClick={() => {
                      setMobileMenuPath(null);
                      mobileTriggerRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label="Mobile menu" className="px-5 py-4">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Home
                  </Link>
                  <Link
                    href="/services"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Services
                  </Link>
                  <Link
                    href="/troubleshooting"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Troubleshooting
                  </Link>
                  <Link
                    href="/printer-setup"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Printer Setup
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/support-request"
                    onClick={() => setMobileMenuPath(null)}
                    className="flex items-center min-h-11 text-[15px] font-semibold text-[#315D7D]"
                  >
                    Get Support
                  </Link>
                </nav>
              </div>

              <div className="p-5 bg-[#F8F9F7] border-t border-[#E2E6E9]">
                <TollFreeContact variant="menu" className="mb-3" />
                <p className="text-[12px] text-[#64748B] leading-relaxed">
                  {siteConfig.independentDisclosure}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
