"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";
import { AnimatedCheck } from "@/components/ui/AnimatedCheck";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const primaryImage = product.imageGallery[0];
  const secondaryImage = product.imageGallery[1];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleAddToCart() {
    const prevQty =
      useCartStore
        .getState()
        .items.find((i) => i.productId === product.id)?.quantity ?? 0;

    addItem(product, 1);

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
    <article className="group bg-white border border-[#E2E6E9] rounded-[4px] flex flex-col h-full transition-[border-color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:border-[#C8D1D9] md:hover:shadow-[0_6px_20px_rgba(24,35,45,0.06)]">
      {/* Image Area */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/3] w-full bg-[#F2F4F6] border-b border-[#E2E6E9] overflow-hidden block"
      >
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-5 transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-105"
        />
        {secondaryImage && (
          <Image
            src={secondaryImage.src}
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="hidden md:block object-contain p-5 opacity-0 transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-100 md:group-hover:scale-105"
          />
        )}
      </Link>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#64748B] mb-1.5">
            {product.categoryLabel}
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-[16px] sm:text-[17px] font-semibold text-[#18232D] leading-snug">
            <Link
              href={`/product/${product.slug}`}
              className="hover:text-[#315D7D] transition-colors duration-200"
            >
              {product.name}
            </Link>
          </h3>

          {/* 2–3 Key Specs */}
          <dl className="mt-3 space-y-1 text-[13px] text-[#64748B]">
            <div className="flex items-center justify-between gap-2">
              <dt className="sr-only">Speed</dt>
              <dd>{product.printSpeed}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="sr-only">Output & Duplex</dt>
              <dd>
                {product.colourCapability} · {product.duplexSupport ? "Auto Duplex" : "Single-sided"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="sr-only">Connectivity</dt>
              <dd className="truncate">{product.connectivity.slice(0, 2).join(" · ")}</dd>
            </div>
          </dl>
        </div>

        {/* Price & Actions */}
        <div className="pt-3 border-t border-[#E2E6E9]">
          <div className="flex items-baseline gap-2 mb-3.5">
            <span className="text-[17px] font-semibold text-[#18232D] tabular-nums">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[13px] text-[#64748B] line-through tabular-nums">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 h-9 px-3 bg-[#315D7D] hover:bg-[#254861] text-white text-[13px] font-medium rounded-[4px] inline-flex items-center justify-center gap-1.5 transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <AnimatedCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Added to cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <Link
              href={`/product/${product.slug}`}
              className="h-9 px-3 border border-[#E2E6E9] hover:border-[#315D7D] text-[#18232D] hover:text-[#315D7D] text-[13px] font-medium rounded-[4px] inline-flex items-center justify-center transition-colors duration-[180ms] shrink-0"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
