"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { SupportCategorySlug, TroubleshootingGuide } from "@/types";
import { supportCategories } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/format";

interface TroubleshootingCatalogueClientProps {
  guides: TroubleshootingGuide[];
}

export function TroubleshootingCatalogueClient({ guides }: TroubleshootingCatalogueClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<SupportCategorySlug | "all">("all");

  const availableCategories = useMemo(
    () => supportCategories.filter((cat) => guides.some((g) => g.category === cat.slug)),
    [guides]
  );

  const filteredGuides = useMemo(() => {
    const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return guides.filter((guide) => {
      if (category !== "all" && guide.category !== category) return false;
      if (terms.length === 0) return true;
      const searchable = [
        guide.title,
        guide.categoryLabel,
        guide.problemDescription,
        ...guide.commonSymptoms,
        ...guide.possibleCauses,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
  }, [guides, search, category]);

  function clearFilters() {
    setSearch("");
    setCategory("all");
  }

  const chipClass = (isActive: boolean) =>
    cn(
      "h-11 md:h-9 px-3 text-[13px] font-medium rounded-[4px] border transition-colors duration-[180ms] cursor-pointer",
      isActive
        ? "border-[#315D7D] bg-[#E8EDF1] text-[#18232D]"
        : "border-[#E2E6E9] bg-white text-[#64748B] hover:text-[#18232D] hover:border-[#315D7D]"
    );

  return (
    <div>
      <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-4 sm:p-5 mb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
          <div className="w-full md:max-w-md">
            <label htmlFor="guide-search" className="sr-only">
              Search troubleshooting guides
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="guide-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guides: offline, paper jam, scanner..."
                className="w-full h-11 md:h-10 pl-9 pr-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[14px] text-[#18232D] placeholder:text-[#94A3B8] focus:border-[#315D7D] focus:outline-none"
              />
            </div>
          </div>

          <p className="text-[14px] text-[#64748B]" role="status">
            Showing{" "}
            <span className="font-semibold text-[#18232D] tabular-nums">
              {filteredGuides.length}
            </span>{" "}
            {filteredGuides.length === 1 ? "guide" : "guides"}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter guides by issue type"
          className="pt-4 border-t border-[#E2E6E9] flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={chipClass(category === "all")}
          >
            All issues
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              aria-pressed={category === cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={chipClass(category === cat.slug)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredGuides.length === 0 ? (
        <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-12 text-center">
          <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
            No troubleshooting guides match your search
          </h2>
          <p className="mt-2 text-[15px] text-[#64748B] max-w-md mx-auto">
            Try a shorter term, clear the filters, or describe the problem in a support request.
          </p>
          <div className="mt-6">
            <Button variant="primary" size="md" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <Link
              key={guide.id}
              href={`/troubleshooting/${guide.slug}`}
              className="group bg-white border border-[#E2E6E9] rounded-[4px] p-5 flex flex-col justify-between gap-4 h-full transition-[border-color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:border-[#315D7D] md:hover:shadow-[0_6px_20px_rgba(24,35,45,0.05)]"
            >
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.09em] text-[#64748B] mb-1.5">
                  {guide.categoryLabel}
                </p>
                <h2 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] md:group-hover:text-[#315D7D] transition-colors">
                  {guide.title}
                </h2>
                <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                  {guide.problemDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E6E9] flex items-center justify-between text-[13px] font-medium text-[#315D7D]">
                <span>{guide.stepByStepGuidance.length} steps · View guide</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 md:group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
