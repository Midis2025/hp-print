import { Phone } from "lucide-react";
import { getTollFreeState, tollFreeCopy } from "@/config/support-contact";
import { cn } from "@/lib/format";

type TollFreeVariant = "header" | "menu" | "footer" | "contact" | "inline";

interface TollFreeContactProps {
  variant: TollFreeVariant;
  className?: string;
}

/**
 * Toll-free number placement. Shows a tel: link only when a verified number is
 * configured in src/config/support-contact.ts; otherwise plain placeholder text.
 */
export function TollFreeContact({ variant, className }: TollFreeContactProps) {
  const { isActive, telHref, display, hours } = getTollFreeState();

  if (variant === "header") {
    return (
      <p
        className={cn(
          "items-center gap-1.5 text-[12.5px] leading-snug text-[#18232D] whitespace-nowrap",
          className
        )}
      >
        <Phone className="w-3.5 h-3.5 text-[#315D7D] shrink-0" aria-hidden="true" />
        <span className="text-[#475569]">{tollFreeCopy.label}:</span>
        {isActive && telHref ? (
          <a
            href={telHref}
            className="font-semibold text-[#18232D] hover:text-[#315D7D] transition-colors duration-200"
          >
            {display}
          </a>
        ) : (
          <span className="font-medium">{tollFreeCopy.comingSoon}</span>
        )}
      </p>
    );
  }

  if (variant === "menu") {
    return (
      <div className={cn("flex items-start gap-2.5 text-[13px]", className)}>
        <Phone className="w-4 h-4 text-[#315D7D] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-medium text-[#18232D]">{tollFreeCopy.brandedLabel}</p>
          {isActive && telHref ? (
            <a href={telHref} className="font-semibold text-[#315D7D] underline underline-offset-2">
              {display}
            </a>
          ) : (
            <p className="text-[#64748B]">{tollFreeCopy.placeholder}</p>
          )}
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={cn("flex items-start gap-2", className)}>
        <Phone className="w-3.5 h-3.5 text-[#9FB0C0] shrink-0 mt-[3px]" aria-hidden="true" />
        <div>
          <p>
            <span>{tollFreeCopy.label}: </span>
            {isActive && telHref ? (
              <a href={telHref} className="text-white hover:underline underline-offset-4">
                {display}
              </a>
            ) : (
              <span>{tollFreeCopy.placeholder}</span>
            )}
          </p>
          {isActive && hours && <p>{hours}</p>}
        </div>
      </div>
    );
  }

  if (variant === "contact") {
    return (
      <div className={cn("bg-white border border-[#E2E6E9] rounded-[4px] p-6", className)}>
        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]">
              {tollFreeCopy.heading}
            </h2>
            {isActive && telHref ? (
              <a
                href={telHref}
                className="mt-1.5 inline-block text-[17px] font-semibold text-[#315D7D] hover:text-[#254861] transition-colors duration-200"
              >
                {display}
              </a>
            ) : (
              <p className="mt-1.5 text-[14px] font-medium text-[#18232D]">
                {tollFreeCopy.placeholder}
              </p>
            )}
            {isActive && hours && <p className="mt-1 text-[13.5px] text-[#64748B]">{hours}</p>}
            <p className="mt-2 text-[13.5px] text-[#64748B] leading-relaxed">
              {tollFreeCopy.description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // inline: a short sentence fragment for use inside existing text blocks
  return isActive && telHref ? (
    <span className={className}>
      <a href={telHref} className="font-medium text-[#315D7D] underline underline-offset-2">
        {display}
      </a>
      {hours ? ` (${hours})` : ""}
    </span>
  ) : (
    <span className={className}>{tollFreeCopy.placeholder}</span>
  );
}
