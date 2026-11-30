interface MarqueeProps {
  items: string[];
  label?: string;
}

/**
 * Infinite horizontal marquee strip with edge fades and hover pause.
 */
export default function Marquee({ items, label }: MarqueeProps) {
  return (
    <div className="w-full">
      {label && (
        <div className="nexis-container mb-5">
          <p className="text-center font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
            {label}
          </p>
        </div>
      )}

      <div className="relative overflow-hidden border-y border-[#FFFFFF]/10 bg-[#0F1410]/65 py-6 backdrop-blur-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0F1410] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0F1410] to-transparent sm:w-28"
        />

        <div className="animate-marquee items-center">
          {[...items, ...items].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="mx-7 flex items-center gap-3.5 sm:mx-10"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#C7A34D]"
              />
              <span className="font-heading text-base font-medium tracking-wide text-[#FFFFFF]/80 transition-colors hover:text-[#C7A34D] sm:text-lg">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
