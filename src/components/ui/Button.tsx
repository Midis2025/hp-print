import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#315D7D] text-white hover:bg-[#254861] border border-transparent",
  secondary:
    "bg-white text-[#18232D] border border-[#E2E6E9] hover:border-[#315D7D] hover:text-[#315D7D]",
  ghost:
    "bg-transparent text-[#18232D] border border-transparent hover:bg-[#E8EDF1]",
  dark:
    "bg-[#18232D] text-white border border-transparent hover:bg-[#263544]",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-11 md:h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-12 px-6 text-[15px]",
};

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-[4px] font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 max-w-full whitespace-nowrap max-[400px]:whitespace-normal max-[400px]:text-center max-[400px]:leading-tight";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseClass, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(baseClass, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
