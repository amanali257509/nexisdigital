import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface HeadingProps {
  label?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Editorial section heading with small uppercase gold label and tight-leading Poppins title.
 */
export default function Heading({
  label,
  title,
  description,
  align = "left",
  className = "",
}: HeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col ${alignClass} ${className}`}
      y={20}
    >
      {label && (
        <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
          {label}
        </span>
      )}
      <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">{title}</h2>
      {description && (
        <p className="mt-4 text-[#FFFFFF]/70">{description}</p>
      )}
    </Reveal>
  );
}
