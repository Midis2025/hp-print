"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { CategorySlug, Product } from "@/types";
import { categories } from "@/data/categories";
import { filterAndSortProducts, type SortOption } from "@/lib/catalog";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";

interface ShopCatalogueClientProps {
  allProducts: Product[];
  fixedCategory?: CategorySlug;
}

type PriceTier = "all" | "under-200" | "200-350" | "over-350";

function priceTierBounds(tier: PriceTier): { minPrice?: number; maxPrice?: number } {
  switch (tier) {
    case "under-200":
      return { maxPrice: 199 };
    case "200-350":
      return { minPrice: 200, maxPrice: 350 };
    case "over-350":
      return { minPrice: 351 };
    default:
      return {};
  }
}

export function ShopCatalogueClient({
  allProducts,
  fixedCategory,
}: ShopCatalogueClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const rawCategory = searchParams.get("category");
  const category: CategorySlug | "all" =
    fixedCategory ?? ((rawCategory as CategorySlug | null) || "all");
  const search = searchParams.get("q") ?? "";
  const priceTier: PriceTier = (searchParams.get("price") as PriceTier) || "all";
  const colour: "all" | "Color" | "Monochrome" =
    (searchParams.get("colour") as "all" | "Color" | "Monochrome") || "all";
  const wirelessOnly = searchParams.get("wireless") === "1";
  const multifunctionOnly = searchParams.get("multifunction") === "1";
  const duplexOnly = searchParams.get("duplex") === "1";
  const inStockOnly = searchParams.get("instock") === "1";
  const sort: SortOption = (searchParams.get("sort") as SortOption) || "newest";

  const updateQuery = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (!val || val === "all" || (key === "sort" && val === "newest")) {
          params.delete(key);
        } else {
          params.set(key, val);
        }
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const filteredProducts = useMemo(() => {
    const bounds = priceTierBounds(priceTier);
    return filterAndSortProducts(allProducts, {
      category: fixedCategory ?? category,
      search,
      ...bounds,
      colour,
      wirelessOnly,
      multifunctionOnly,
      duplexOnly,
      inStockOnly,
      sort,
    });
  }, [
    allProducts,
    fixedCategory,
    category,
    search,
    priceTier,
    colour,
    wirelessOnly,
    multifunctionOnly,
    duplexOnly,
    inStockOnly,
    sort,
  ]);

  const activeFilterCount =
    (!fixedCategory && rawCategory ? 1 : 0) +
    (search.trim() ? 1 : 0) +
    (priceTier !== "all" ? 1 : 0) +
    (colour !== "all" ? 1 : 0) +
    (wirelessOnly ? 1 : 0) +
    (multifunctionOnly ? 1 : 0) +
    (duplexOnly ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  function clearAllFilters() {
    updateQuery({
      category: null,
      q: null,
      price: null,
      colour: null,
      wireless: null,
      multifunction: null,
      duplex: null,
      instock: null,
    });
  }

  const filterSidebarContent = (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="catalogue-search"
          className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-2"
        >
          Search Models
        </label>
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={search}
            onChange={(e) => updateQuery({ q: e.target.value || null })}
            placeholder="Model, toner, duplex..."
            className="w-full h-10 pl-9 pr-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[13.5px] text-[#18232D] placeholder:text-[#94A3B8] focus:border-[#315D7D] focus:outline-none"
          />
        </div>
      </div>

      {!fixedCategory && (
        <fieldset className="pt-5 border-t border-[#E2E6E9]">
          <legend className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-3">
            Printer Category
          </legend>
          <div className="space-y-2 text-[13.5px]">
            <label className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
              <input
                type="radio"
                name="category-filter"
                checked={!rawCategory}
                onChange={() => updateQuery({ category: null })}
                className="accent-[#315D7D]"
              />
              <span>All Printers</span>
            </label>
            {categories.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
                <input
                  type="radio"
                  name="category-filter"
                  checked={category === cat.slug}
                  onChange={() => updateQuery({ category: cat.slug })}
                  className="accent-[#315D7D]"
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="pt-5 border-t border-[#E2E6E9]">
        <legend className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-3">
          Price Range (Demo USD)
        </legend>
        <div className="space-y-2 text-[13.5px]">
          {[
            { value: "all", label: "All Prices" },
            { value: "under-200", label: "Under $200" },
            { value: "200-350", label: "$200 – $350" },
            { value: "over-350", label: "Over $350" },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
              <input
                type="radio"
                name="price-filter"
                checked={priceTier === opt.value}
                onChange={() => updateQuery({ price: opt.value === "all" ? null : opt.value })}
                className="accent-[#315D7D]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="pt-5 border-t border-[#E2E6E9]">
        <legend className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-3">
          Output Type
        </legend>
        <div className="space-y-2 text-[13.5px]">
          {[
            { value: "all", label: "Color & Monochrome" },
            { value: "Color", label: "Color Printing" },
            { value: "Monochrome", label: "Monochrome Only" },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
              <input
                type="radio"
                name="colour-filter"
                checked={colour === opt.value}
                onChange={() => updateQuery({ colour: opt.value === "all" ? null : opt.value })}
                className="accent-[#315D7D]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="pt-5 border-t border-[#E2E6E9]">
        <legend className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-3">
          Capabilities & Availability
        </legend>
        <div className="space-y-2.5 text-[13.5px]">
          <label className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
            <input
              type="checkbox"
              checked={wirelessOnly}
              onChange={(e) => updateQuery({ wireless: e.target.checked ? "1" : null })}
              className="h-4 w-4 accent-[#315D7D]"
            />
            <span>Wireless Connectivity</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
            <input
              type="checkbox"
              checked={multifunctionOnly}
              onChange={(e) => updateQuery({ multifunction: e.target.checked ? "1" : null })}
              className="h-4 w-4 accent-[#315D7D]"
            />
            <span>Multifunction (Print / Scan / Copy)</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
            <input
              type="checkbox"
              checked={duplexOnly}
              onChange={(e) => updateQuery({ duplex: e.target.checked ? "1" : null })}
              className="h-4 w-4 accent-[#315D7D]"
            />
            <span>Automatic Duplex Printing</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => updateQuery({ instock: e.target.checked ? "1" : null })}
              className="h-4 w-4 accent-[#315D7D]"
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </fieldset>

      {activeFilterCount > 0 && (
        <div className="pt-4 border-t border-[#E2E6E9]">
          <Button variant="secondary" size="sm" onClick={clearAllFilters} className="w-full">
            Clear All Filters ({activeFilterCount})
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <aside
        aria-label="Product filters"
        className="hidden lg:block lg:col-span-3 bg-white border border-[#E2E6E9] rounded-[4px] p-6"
      >
        {filterSidebarContent}
      </aside>

      <div className="lg:col-span-9">
        <div className="bg-white border border-[#E2E6E9] rounded-[4px] px-4 py-3 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 h-9 px-3 border border-[#E2E6E9] rounded-[4px] text-[13px] font-medium text-[#18232D] hover:border-[#315D7D] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </button>

            <p className="text-[13.5px] text-[#64748B]">
              Showing{" "}
              <span className="font-semibold text-[#18232D] tabular-nums">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "printer" : "printers"}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="catalogue-sort" className="text-[13px] text-[#64748B]">
              Sort by:
            </label>
            <select
              id="catalogue-sort"
              value={sort}
              onChange={(e) => updateQuery({ sort: e.target.value })}
              className="h-9 px-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[13px] font-medium text-[#18232D] focus:border-[#315D7D] focus:outline-none cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Product Name (A–Z)</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-12 text-center">
            <h3 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
              No printers match your selected filters
            </h3>
            <p className="mt-2 text-[14.5px] text-[#64748B] max-w-md mx-auto">
              Adjust your search terms or clear active filter criteria to view the full Printform
              demonstration catalogue.
            </p>
            <div className="mt-6">
              <Button variant="primary" size="md" onClick={clearAllFilters}>
                Clear Filters
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isMobileFilterOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter printers"
            className="fixed inset-0 z-50 lg:hidden flex justify-start"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="fixed inset-0 bg-[#18232D]/40"
              onClick={() => setIsMobileFilterOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReduced ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: "-100%" }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-xs bg-white h-full border-r border-[#E2E6E9] flex flex-col"
            >
              <div className="px-5 h-14 border-b border-[#E2E6E9] flex items-center justify-between">
                <span className="font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[#18232D]">
                  Filter Catalogue
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label="Close filter drawer"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-[4px] text-[#64748B] hover:text-[#18232D]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">{filterSidebarContent}</div>

              <div className="p-4 border-t border-[#E2E6E9] bg-[#F8F9F7]">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full"
                >
                  Show {filteredProducts.length} Results
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
