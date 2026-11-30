import type { Metadata } from "next";
import { Instagram, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start your website, Shopify store, creative project, or AI automation with Nexis Digital. Reach us on WhatsApp, email, or the project form.",
};

const nextSteps = [
  {
    num: "01",
    title: "We review your brief",
    description:
      "We read through your goals and links before getting on a call so we don't waste your time.",
  },
  {
    num: "02",
    title: "Quick WhatsApp or video chat",
    description:
      "We clarify scope, timeline, and the smartest approach for your budget.",
  },
  {
    num: "03",
    title: "Clear proposal & kickoff",
    description:
      "You get a straightforward breakdown of deliverables and milestones to start.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5">
            <Reveal y={16}>
              <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
                CONTACT US
              </span>
              <h1 className="mt-4 font-heading font-bold text-[#FFFFFF]">
                Let&apos;s talk about{" "}
                <span className="text-[#C7A34D]">your project.</span>
              </h1>
              <p className="mt-4 text-[#FFFFFF]/70">
                Fill out the form or message us directly on WhatsApp. We reply
                fast and keep things simple.
              </p>
            </Reveal>

            <Reveal delay={0.1} y={18}>
              <div className="mt-8 space-y-4 border-t border-[#FFFFFF]/10 pt-8 text-sm">
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 text-[#FFFFFF]/80 transition-colors hover:text-[#C7A34D]"
                >
                  <Mail className="h-4 w-4 text-[#C7A34D]" strokeWidth={1.6} />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-[#FFFFFF]/80 transition-colors hover:text-[#C7A34D]"
                >
                  <Phone className="h-4 w-4 text-[#C7A34D]" strokeWidth={1.6} />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <div className="flex items-center gap-3 text-[#FFFFFF]/70">
                  <MapPin className="h-4 w-4 text-[#C7A34D]" strokeWidth={1.6} />
                  {/* PLACEHOLDER: Location line */}
                  <span>{siteConfig.contact.location}</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  href={siteConfig.contact.whatsapp}
                  external
                  variant="primary"
                  size="sm"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>Chat on WhatsApp</span>
                </Button>

                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#C7A34D] hover:text-[#C7A34D]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.6} />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#C7A34D] hover:text-[#C7A34D]"
                >
                  <Facebook className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12} y={20}>
              <ContactForm />
            </Reveal>
          </div>
        </div>

        {/* What Happens Next Strip */}
        <div className="mt-16 border-t border-[#FFFFFF]/10 pt-14">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
            WHAT HAPPENS NEXT
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {nextSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.08} y={16}>
                <div className="rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/70 p-6">
                  <span className="font-heading text-xs font-semibold tracking-widest text-[#C7A34D]">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-heading font-semibold text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FFFFFF]/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
