"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { SupportCategorySlug, SupportService } from "@/types";
import { supportCategories } from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Button } from "@/components/ui/Button";

interface ServicesCatalogueClientProps {
  allServices: SupportService[];
}

type SortOption = "recommended" | "name-asc";

function isSupportCategory(value: string | null): value is SupportCategorySlug {
  return supportCategories.some((cat) => cat.slug === value);
}

function matchesQuery(service: SupportService, query: string): boolean {
  if (!query) return true;
  const searchable = [
    service.title,
    service.categoryLabel,
    service.shortDescription,
    service.supportScope,
    ...service.commonSymptoms,
    ...service.operatingSystems,
  ]
    .join(" ")
    .toLowerCase();

  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => searchable.includes(term));
}

export function ServicesCatalogueClient({ allServices }: ServicesCatalogueClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const rawCategory = searchParams.get("category");
  const category: SupportCategorySlug | "all" = isSupportCategory(rawCategory)
    ? rawCategory
    : "all";
  const search = searchParams.get("q") ?? "";
  const sort: SortOption = searchParams.get("sort") === "name-asc" ? "name-asc" : "recommended";

  const updateQuery = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (!val || val === "all" || (key === "sort" && val === "recommended")) {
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

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = allServices.filter(
      (service) =>
        (category === "all" || service.category === category) && matchesQuery(service, query)
    );
    if (sort === "name-asc") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    return filtered;
  }, [allServices, category, search, sort]);

  const activeFilterCount = (category !== "all" ? 1 : 0) + (search.trim() ? 1 : 0);

  function clearAllFilters() {
    updateQuery({ category: null, q: null });
  }

  const filterSidebarContent = (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="catalogue-search"
          className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-2"
        >
          Search Support Topics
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
            placeholder="Offline, Wi-Fi, driver..."
            className="w-full h-11 md:h-10 pl-9 pr-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[14px] text-[#18232D] placeholder:text-[#94A3B8] focus:border-[#315D7D] focus:outline-none"
          />
        </div>
      </div>

      <fieldset className="pt-5 border-t border-[#E2E6E9]">
        <legend className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#18232D] mb-3">
          Issue Type
        </legend>
        <div className="space-y-2 text-[14px]">
          <label className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
            <input
              type="radio"
              name="category-filter"
              checked={category === "all"}
              onChange={() => updateQuery({ category: null })}
              className="accent-[#315D7D]"
            />
            <span>All support topics</span>
          </label>
          {supportCategories.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2.5 cursor-pointer text-[#18232D]">
              <input
                type="radio"
                name="category-filter"
                checked={category === cat.slug}
                onChange={() => updateQuery({ category: cat.slug })}
                className="accent-[#315D7D]"
              />
              <span>{cat.label}</span>
            </label>
          ))}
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
    <div className="grid grid-cols-1 lg:grid-cols-[16.5rem_minmax(0,1fr)] gap-8 items-start">
      <aside
        aria-label="Support service filters"
        className="hidden lg:block bg-white border border-[#E2E6E9] rounded-[4px] p-5 xl:p-6"
      >
        {filterSidebarContent}
      </aside>

      <div className="min-w-0">
        <div className="bg-white border border-[#E2E6E9] rounded-[4px] px-4 py-3 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 h-11 px-3 border border-[#E2E6E9] rounded-[4px] text-[13px] font-medium text-[#18232D] hover:border-[#315D7D] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </button>

            <p className="text-[14px] text-[#64748B]" role="status">
              Showing{" "}
              <span className="font-semibold text-[#18232D] tabular-nums">
                {filteredServices.length}
              </span>{" "}
              {filteredServices.length === 1 ? "service" : "services"}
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
              className="h-11 md:h-9 px-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[13px] font-medium text-[#18232D] focus:border-[#315D7D] focus:outline-none cursor-pointer"
            >
              <option value="recommended">Recommended</option>
              <option value="name-asc">Service Name (A–Z)</option>
            </select>
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-12 text-center">
            <h3 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
              No support services match your search
            </h3>
            <p className="mt-2 text-[15px] text-[#64748B] max-w-md mx-auto">
              Try a broader term such as &ldquo;offline&rdquo; or &ldquo;Wi-Fi&rdquo;, or clear the
              active filters to view every support topic.
            </p>
            <div className="mt-6">
              <Button variant="primary" size="md" onClick={clearAllFilters}>
                Clear Filters
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isMobileFilterOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter support services"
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
                  Filter Services
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label="Close filter drawer"
                  className="w-11 h-11 -mr-2 inline-flex items-center justify-center rounded-[4px] text-[#64748B] hover:text-[#18232D]"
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
                  Show {filteredServices.length} Results
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
