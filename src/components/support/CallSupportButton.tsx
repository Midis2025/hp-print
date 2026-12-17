import { Phone } from "lucide-react";
import { getTollFreeState, tollFreeCopy } from "@/config/support-contact";
import { Button, ButtonLink } from "@/components/ui/Button";

interface CallSupportButtonProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Secondary "Call Toll-Free Support" action. A working tel: link once a verified
 * number is configured; until then a disabled button marked Coming Soon.
 */
export function CallSupportButton({ size = "md", className }: CallSupportButtonProps) {
  const { isActive, telHref, display } = getTollFreeState();

  if (isActive && telHref) {
    return (
      <ButtonLink
        href={telHref}
        variant="secondary"
        size={size}
        className={className}
        aria-label={`${tollFreeCopy.callAction}: ${display}`}
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        <span>{tollFreeCopy.callAction}</span>
      </ButtonLink>
    );
  }

  return (
    <Button variant="secondary" size={size} className={className} disabled>
      <Phone className="w-4 h-4" aria-hidden="true" />
      <span>
        {tollFreeCopy.callAction} · {tollFreeCopy.comingSoon}
      </span>
    </Button>
  );
}
