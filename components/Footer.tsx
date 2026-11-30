import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#FFFFFF]/10 bg-[#0F1410]/90">
      <div className="nexis-container py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Nexis Digital Logo"
                width={168}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-[#FFFFFF]/70">
              Websites, Shopify stores, creative production, and AI automation —
              built by one focused team.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexis Digital on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 text-[#FFFFFF]/80 transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/15 hover:text-[#C7A34D]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexis Digital on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 text-[#FFFFFF]/80 transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/15 hover:text-[#C7A34D]"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Nexis Digital on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 text-[#FFFFFF]/80 transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/15 hover:text-[#C7A34D]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#FFFFFF] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FFFFFF]/70 transition-colors hover:text-[#C7A34D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#FFFFFF] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FFFFFF]/70 transition-colors hover:text-[#C7A34D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#FFFFFF] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FFFFFF]/70">
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C7A34D]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C7A34D]" strokeWidth={1.6} />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C7A34D]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C7A34D]" strokeWidth={1.6} />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A34D]" strokeWidth={1.6} />
                <span>{siteConfig.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FFFFFF]/10 pt-8 text-center text-xs text-[#FFFFFF]/60 sm:flex-row sm:text-left">
          <p>© 2026 Nexis Digital. All rights reserved.</p>
          <p>nexisdigital.agency</p>
        </div>
      </div>
    </footer>
  );
}
