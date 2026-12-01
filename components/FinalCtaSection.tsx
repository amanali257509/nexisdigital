import { ArrowRight, MessageCircle } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export default function FinalCtaSection() {
  return (
    <Section>
      <Reveal y={24}>
        <div className="nexis-glass relative overflow-hidden rounded-3xl border-[#C7A34D]/30 bg-gradient-to-br from-[#C7A34D]/15 via-[#0F1410]/80 to-[#0F1410]/90 p-8 text-center sm:p-16">
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
              FREE AUDIT
            </span>
            <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
              Want a clear look at what to fix first?
            </h2>
            <p className="mt-4 text-[#FFFFFF]/70">
              Send us your website, Shopify store, or workflow bottleneck. We
              will review it and share practical next steps — no pressure.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button href="/contact" variant="primary" size="md">
                <span>Get a Free Audit</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
              <Button
                href={siteConfig.contact.whatsapp}
                external
                variant="outline"
                size="md"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>Chat on WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
