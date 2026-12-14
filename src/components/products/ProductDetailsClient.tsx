"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Maximize2, Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { AnimatedCheck } from "@/components/ui/AnimatedCheck";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface ProductDetailsClientProps {
  product: Product;
}

const angleLabel: Record<string, string> = {
  "front-three-quarter": "Front 3/4 View",
  "alternative-angle": "Framing View",
  detail: "Hardware Detail",
};

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const addItem = useCartStore((s) => s.addItem);
  const prefersReduced = useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeImage = product.imageGallery[selectedIndex] ?? product.imageGallery[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % product.imageGallery.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === 0 ? product.imageGallery.length - 1 : prev - 1
        );
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isLightboxOpen, product.imageGallery.length]);

  function handleAddToCart() {
    const prevQty =
      useCartStore
        .getState()
        .items.find((i) => i.productId === product.id)?.quantity ?? 0;

    addItem(product, quantity);

    const nextQty =
      useCartStore
        .getState()
        .items.find((i) => i.productId === product.id)?.quantity ?? 0;

    if (nextQty > prevQty) {
      setJustAdded(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setJustAdded(false), 1200);
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] w-full bg-[#F2F4F6] border border-[#E2E6E9] rounded-[4px] overflow-hidden group">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeImage.src}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                className="absolute inset-0"
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-contain p-6 sm:p-8"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Enlarge product image"
              className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 h-9 px-3 bg-white/95 border border-[#E2E6E9] rounded-[4px] text-[12.5px] font-medium text-[#18232D] hover:border-[#315D7D] hover:text-[#315D7D] transition-[border-color,color,transform] duration-[180ms] active:scale-[0.97] cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Zoom</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {product.imageGallery.map((img, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View ${angleLabel[img.angle] ?? `image ${idx + 1}`}`}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative aspect-[4/3] bg-[#F2F4F6] border rounded-[4px] overflow-hidden cursor-pointer transition-[border-color,opacity,transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    isSelected
                      ? "border-[#315D7D] ring-1 ring-[#315D7D] opacity-100"
                      : "border-[#E2E6E9] opacity-80 hover:opacity-100 hover:border-[#94A3B8]"
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-contain p-2.5"
                  />
                  <span className="sr-only">{angleLabel[img.angle]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Primary Product Summary & Purchase Controls */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <Link
              href={`/shop/category/${product.category}`}
              className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#315D7D] hover:underline"
            >
              {product.categoryLabel}
            </Link>
            <span className="text-[12px] font-medium text-[#64748B]">
              Model {product.modelNumber}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] font-semibold text-[#18232D] leading-tight">
            {product.name}
          </h1>

          {/* Dummy Price */}
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-[26px] font-semibold text-[#18232D] tabular-nums">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[16px] text-[#64748B] line-through tabular-nums">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
            <span className="text-[12px] text-[#64748B]">Demo price ({product.currency})</span>
          </div>

          <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Availability */}
          <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E2E6E9] rounded-[4px] text-[13px] font-medium text-[#18232D]">
            <span
              className={cn(
                "w-2 h-2 rounded-full",
                product.availability === "In Stock"
                  ? "bg-[#2F6F4E]"
                  : product.availability === "Low Stock"
                  ? "bg-[#B45309]"
                  : "bg-[#315D7D]"
              )}
              aria-hidden="true"
            />
            <span>Availability: {product.availability} (Demo)</span>
          </div>

          {/* Key Specs Snapshot */}
          <dl className="mt-6 border-y border-[#E2E6E9] divide-y divide-[#E2E6E9] text-[14px]">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Technology</dt>
              <dd className="font-medium text-[#18232D] text-right">{product.printTechnology}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Print Speed</dt>
              <dd className="font-medium text-[#18232D] text-right">{product.printSpeed}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Output & Duplex</dt>
              <dd className="font-medium text-[#18232D] text-right">
                {product.colourCapability} · {product.duplexSupport ? "Automatic Duplex" : "Manual"}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Connectivity</dt>
              <dd className="font-medium text-[#18232D] text-right">
                {product.connectivity.join(", ")}
              </dd>
            </div>
          </dl>

          {/* Quantity & Actions */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center h-11 bg-white border border-[#E2E6E9] rounded-[4px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full inline-flex items-center justify-center text-[#18232D] hover:bg-[#F8F9F7] transition-[background-color,transform] duration-[180ms] active:scale-[0.92] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={quantity}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    if (Number.isFinite(parsed)) {
                      setQuantity(Math.max(1, Math.min(25, parsed)));
                    }
                  }}
                  aria-label="Quantity"
                  className="w-12 text-center text-[14px] font-medium text-[#18232D] focus:outline-none tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full inline-flex items-center justify-center text-[#18232D] hover:bg-[#F8F9F7] transition-[background-color,transform] duration-[180ms] active:scale-[0.92] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className="flex-1"
              >
                {justAdded ? (
                  <>
                    <AnimatedCheck className="w-4 h-4" />
                    <span>Added to cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </Button>
            </div>

            <ButtonLink
              href={`/contact?product=${encodeURIComponent(product.slug)}`}
              variant="secondary"
              size="md"
              className="w-full"
            >
              Product Enquiry
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} enlarged gallery`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="fixed inset-0 bg-[#18232D]/80"
              onClick={() => setIsLightboxOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-4xl bg-white border border-[#E2E6E9] rounded-[4px] overflow-hidden"
            >
              <div className="px-5 py-3.5 border-b border-[#E2E6E9] flex items-center justify-between">
                <p className="text-[14px] font-medium text-[#18232D]">
                  {product.name} — {angleLabel[activeImage.angle] ?? "View"}
                </p>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close image zoom"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-[4px] text-[#64748B] hover:text-[#18232D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full bg-[#F2F4F6]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeImage.src}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="90vw"
                      className="object-contain p-6"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="px-5 py-3 border-t border-[#E2E6E9] bg-white flex items-center justify-between">
                <div className="flex gap-2">
                  {product.imageGallery.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={cn(
                        "px-3 py-1.5 text-[12.5px] font-medium rounded-[4px] border transition-colors duration-[180ms] cursor-pointer",
                        idx === selectedIndex
                          ? "border-[#315D7D] bg-[#E8EDF1] text-[#18232D]"
                          : "border-[#E2E6E9] text-[#64748B] hover:text-[#18232D]"
                      )}
                    >
                      {angleLabel[img.angle] ?? `Angle ${idx + 1}`}
                    </button>
                  ))}
                </div>
                <span className="text-[12px] text-[#64748B] hidden sm:inline">
                  Use Left/Right arrows or Esc to close
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
