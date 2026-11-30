import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  ariaLabel?: string;
}

/**
 * Consistent 80px top/bottom section wrapper with 1200px container.
 */
export default function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  ariaLabel,
}: SectionProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={`py-20 ${className}`}>
      <div className={`nexis-container ${containerClassName}`}>{children}</div>
    </section>
  );
}
