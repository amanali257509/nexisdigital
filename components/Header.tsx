"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full py-3.5 transition-all duration-300">
        <div className="nexis-container flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* LEFT: Logo */}
          <Link
            href="/"
            aria-label="Nexis Digital Home"
            className="flex shrink-0 items-center lg:justify-self-start"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/logo.png"
              alt="Nexis Digital Logo"
              width={156}
              height={44}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* CENTER: Floating Glass Pill Navigation (Desktop) */}
          <nav
            aria-label="Main navigation"
            className={`hidden items-center gap-7 rounded-full border px-7 py-2.5 transition-all duration-300 lg:flex lg:justify-self-center ${
              scrolled
                ? "border-[#C7A34D]/25 bg-[#0F1410]/85"
                : "border-[#FFFFFF]/12 bg-[#0F1410]/65"
            }`}
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 36px rgba(0,0,0,0.48)",
            }}
          >
            {siteConfig.navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-0.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-[#C7A34D]"
                      : "text-[#FFFFFF]/80 hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#C7A34D] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Floating Glass Action Buttons / Mobile Hamburger */}
          <div className="flex items-center gap-2.5 lg:justify-self-end">
            <div className="hidden items-center gap-2.5 lg:flex">
              <Link
                href="/portfolio"
                className="btn-fill inline-flex items-center justify-center rounded-full border border-[#FFFFFF]/15 bg-[#0F1410]/65 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]/90 backdrop-blur-xl transition-all duration-300 hover:border-[#C7A34D]/70 hover:text-[#C7A34D]"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                className="btn-fill inline-flex items-center justify-center rounded-full bg-[#C7A34D] px-5 py-2.5 text-sm font-semibold text-[#0F1410] transition-all duration-300 hover:bg-[#C7A34D]/90 hover:shadow-[0_0_24px_rgba(199,163,77,0.4)]"
              >
                Contact Us
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 bg-[#0F1410]/75 text-[#FFFFFF] backdrop-blur-xl transition-colors hover:border-[#C7A34D] hover:text-[#C7A34D] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Glass Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[72px] z-40 flex h-[calc(100dvh-72px)] flex-col justify-between border-t border-[#FFFFFF]/10 bg-[#0F1410]/92 p-6 lg:hidden"
            style={{
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-2 pt-4"
            >
              {siteConfig.navLinks.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 * idx,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 font-heading text-xl font-medium transition-colors ${
                        isActive
                          ? "border-[#C7A34D]/40 bg-[#C7A34D]/10 text-[#C7A34D]"
                          : "border-transparent text-[#FFFFFF]/85 hover:border-[#FFFFFF]/10 hover:bg-[#FFFFFF]/5"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#C7A34D]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#FFFFFF]/10 pt-6">
              <Link
                href="/portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-fill inline-flex w-full items-center justify-center rounded-full border border-[#C7A34D] px-6 py-3.5 text-base font-semibold text-[#C7A34D] transition-colors hover:bg-[#C7A34D]/10"
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-fill inline-flex w-full items-center justify-center rounded-full bg-[#C7A34D] px-6 py-3.5 text-base font-semibold text-[#0F1410] transition-colors hover:bg-[#C7A34D]/90"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
