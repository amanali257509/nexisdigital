"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function FinalCtaSection() {
  return (
    <section className="py-20">
      <div className="nexis-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C7A34D]/30 bg-gradient-to-br from-[#C7A34D]/15 via-[#0F1410]/90 to-[#0F1410] p-8 text-center backdrop-blur-md sm:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#C7A34D]/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
              Let&apos;s Build Together
            </span>
            <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
              Ready to Launch Your Project?
            </h2>
            <p className="mt-4 text-[#FFFFFF]/75">
              Tell us what you are building — whether it is a custom website,
              Shopify store, creative campaign, or AI automation. We reply fast
              on WhatsApp and email.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#C7A34D] px-7 py-3.5 font-heading text-sm font-semibold text-[#0F1410] transition-all duration-300 hover:bg-[#C7A34D]/90 hover:shadow-[0_0_28px_rgba(199,163,77,0.4)] sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="btn-shine inline-flex items-center justify-center gap-2 rounded-full border border-[#C7A34D]/70 bg-[#0F1410]/50 px-7 py-3.5 font-heading text-sm font-semibold text-[#C7A34D] transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/10 sm:text-base"
              >
                <Mail className="h-4 w-4" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
