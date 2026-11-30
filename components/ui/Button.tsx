"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

const variantClasses = {
  primary:
    "bg-[#C7A34D] text-[#0F1410] hover:bg-[#C7A34D]/90 hover:shadow-[0_0_26px_rgba(199,163,77,0.35)]",
  outline:
    "border border-[#C7A34D]/70 bg-[#0F1410]/40 text-[#C7A34D] hover:border-[#C7A34D] hover:bg-[#C7A34D]/10",
  ghost:
    "text-[#FFFFFF]/85 hover:text-[#C7A34D]",
};

const sizeClasses = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm sm:text-base",
  lg: "px-8 py-4 text-base",
};

/**
 * Reusable Nexis Digital Button supporting internal links, external links, and form buttons.
 */
export default function Button({
  children,
  href,
  external = false,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const base =
    "btn-fill inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
