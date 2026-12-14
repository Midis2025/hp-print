"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { headerNavItems } from "@/config/navigation";
import { categories } from "@/data/categories";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/format";
import { EASE_OUT_EXPO, MOTION_DURATION } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);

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

  const totalItems = hydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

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
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  }

  return (
    <>
      <div className="bg-[#E8EDF1] border-b border-[#E2E6E9] text-[#18232D]">
        <div className="pf-container py-2 flex items-center justify-center text-center">
          <p className="text-[12px] sm:text-[12.5px] leading-snug text-[#18232D]">
            {siteConfig.announcementText}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-[#E2E6E9]">
        <div className="pf-container h-16 md:h-[72px] flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileMenuPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 -ml-1.5 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7] transition-colors duration-[180ms]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-2"
              aria-label={`${siteConfig.brandName} homepage`}
            >
              <Image
                src="/images/brand/printform-logo.svg"
                alt=""
                width={26}
                height={26}
                priority
              />
              <span className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold tracking-[-0.025em] text-[#18232D]">
                {siteConfig.brandName}
              </span>
              <span className="hidden sm:inline-block text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B] border-l border-[#E2E6E9] pl-2.5 ml-0.5">
                Demo
              </span>
            </Link>
          </div>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {headerNavItems.map((item) => {
              if (item.hasDropdown) {
                const isCatActive = pathname.startsWith("/shop/category");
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
                        "relative inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors duration-[250ms] cursor-pointer after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#315D7D] after:origin-left after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isCatActive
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
                          className="absolute left-0 top-full pt-1 w-72 z-50"
                        >
                          <div className="bg-white border border-[#E2E6E9] rounded-[4px] shadow-sm py-2">
                            <div className="px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#64748B]">
                              Printer Categories
                            </div>
                            {categories.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/shop/category/${cat.slug}`}
                                onClick={() => setCatOpenPath(null)}
                                className="block px-4 py-2.5 hover:bg-[#F8F9F7] transition-colors duration-150"
                              >
                                <div className="text-[14px] font-medium text-[#18232D]">
                                  {cat.name}
                                </div>
                                <div className="text-[12px] text-[#64748B] line-clamp-1">
                                  {cat.idealFor}
                                </div>
                              </Link>
                            ))}
                            <div className="mt-1 pt-1 border-t border-[#E2E6E9]">
                              <Link
                                href="/shop"
                                onClick={() => setCatOpenPath(null)}
                                className="block px-4 py-2 text-[13px] font-medium text-[#315D7D] hover:bg-[#F8F9F7] transition-colors duration-150"
                              >
                                View All Printers →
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
                  : pathname === item.href || (item.href === "/shop" && pathname === "/shop");

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[14px] font-medium transition-colors duration-[250ms] after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#315D7D] after:origin-left after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)]",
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

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpenPath(isSearchOpen ? null : pathname)}
              aria-label={isSearchOpen ? "Close search" : "Search printers"}
              aria-expanded={isSearchOpen}
              className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7] hover:text-[#315D7D] transition-colors duration-[180ms] cursor-pointer"
            >
              {isSearchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping cart with ${totalItems} items`}
              className="relative inline-flex items-center gap-2 h-9 px-2.5 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7] hover:text-[#315D7D] transition-colors duration-[180ms] cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <motion.span
                key={totalItems}
                initial={prefersReduced || totalItems === 0 ? false : { scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="text-[13px] font-medium tabular-nums inline-block"
              >
                {totalItems}
              </motion.span>
            </button>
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
                <label htmlFor="header-printer-search" className="sr-only">
                  Search printer models, categories, or specifications
                </label>
                <input
                  id="header-printer-search"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search printers by model, ink tank, laser, wireless..."
                  className="flex-1 bg-transparent text-[14px] text-[#18232D] placeholder:text-[#64748B] focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 text-[13px] font-medium bg-[#315D7D] text-white rounded-[4px] hover:bg-[#254861] transition-colors duration-[180ms] cursor-pointer"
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
                  <span className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]">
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
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] text-[#18232D] hover:bg-[#F8F9F7]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label="Mobile menu" className="px-5 py-6 space-y-1">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuPath(null)}
                    className="block py-2.5 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Home
                  </Link>
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuPath(null)}
                    className="block py-2.5 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    All Printers
                  </Link>

                  <div className="py-3 border-b border-[#E2E6E9]/60">
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#64748B] mb-2">
                      Categories
                    </p>
                    <div className="space-y-1 pl-2">
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/shop/category/${cat.slug}`}
                          onClick={() => setMobileMenuPath(null)}
                          className="block py-1.5 text-[14px] text-[#18232D] hover:text-[#315D7D]"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/about"
                    onClick={() => setMobileMenuPath(null)}
                    className="block py-2.5 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuPath(null)}
                    className="block py-2.5 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setMobileMenuPath(null)}
                    className="block py-2.5 text-[15px] font-medium text-[#18232D] border-b border-[#E2E6E9]/60"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setMobileMenuPath(null)}
                    className="block py-2.5 text-[15px] font-medium text-[#315D7D]"
                  >
                    Shopping Cart ({totalItems})
                  </Link>
                </nav>
              </div>

              <div className="p-5 bg-[#F8F9F7] border-t border-[#E2E6E9]">
                <p className="text-[12px] text-[#64748B] leading-relaxed">
                  {siteConfig.demoNotice}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
