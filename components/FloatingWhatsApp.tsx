"use client";

import { siteConfig } from "@/lib/site";

export default function FloatingWhatsApp() {
  return (
    <div className="group fixed right-5 bottom-5 z-40 flex flex-row-reverse items-center gap-3">
      <a
        href={siteConfig.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#C7A34D] text-[#0F1410] shadow-[0_8px_30px_rgba(199,163,77,0.35)] transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A34D]"
      >
        <span
          aria-hidden="true"
          className="whatsapp-pulse-ring absolute inset-0 rounded-full border-2 border-[#C7A34D]"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative z-10 h-7 w-7 transition-transform duration-300 group-hover:rotate-6"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
        </svg>
      </a>

      {/* Hover Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none hidden translate-x-[6px] rounded-full border border-[#C7A34D]/35 bg-[#0F1410]/95 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#FFFFFF] opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block"
      >
        Chat on WhatsApp
      </span>
    </div>
  );
}
