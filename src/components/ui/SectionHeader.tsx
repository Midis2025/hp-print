import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "between";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "between",
}: SectionHeaderProps) {
  return (
    <div
      className={
        align === "between"
          ? "flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8 mb-8 md:mb-10 lg:mb-12"
          : "max-w-3xl mb-8 md:mb-10 lg:mb-12"
      }
    >
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2.5">
            {eyebrow}
          </p>
        )}
        <h2 className="pf-section-title text-[#18232D]">{title}</h2>
        {description && (
          <p className="mt-3 max-w-2xl text-[15px] sm:text-[16px] text-[#64748B] leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#18232D] hover:text-[#315D7D] transition-colors shrink-0 group min-h-11 md:min-h-0 md:pb-1"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
