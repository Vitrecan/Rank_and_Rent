import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "on-dark" | "blue";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-8 rounded bg-amber-500 px-24 py-12 min-h-[48px] text-16 font-semibold text-grey-900 shadow-2 hover:bg-amber-400 active:bg-amber-600 no-underline",
  blue:
    "inline-flex items-center justify-center gap-8 rounded bg-blue-600 px-24 py-12 min-h-[48px] text-16 font-semibold text-white hover:bg-blue-700 disabled:opacity-60 no-underline",
  secondary:
    "inline-flex items-center gap-8 min-h-[48px] py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4",
  "on-dark":
    "inline-flex items-center gap-8 min-h-[48px] py-12 text-16 font-semibold text-blue-100 hover:text-white underline underline-offset-4",
};

export function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  disabled = false,
  className = "",
  onClick,
}: ButtonProps) {
  const classes = `${variantClasses[variant]} ${className}`.trim();

  if (href) {
    if (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("#")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
