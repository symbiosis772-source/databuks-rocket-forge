import React, { useRef } from "react";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub } from "@/components/ui/ticket";
import { Lettering } from "@/components/ui/lettering";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Mascot } from "@/components/ui/mascot";
import { Sticker } from "@/components/ui/sticker";

export const FinalCtaSection: React.FC = () => {
  const { openInquiry } = useInquiry();
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 px-3 sm:px-6" aria-labelledby="final-cta-heading">
      <div data-gsap-reveal className="relative mx-auto max-w-4xl">
        <Ticket stock="index-card" stubWidth={128} seed="cta-ticket" className="max-w-none w-full min-w-0">
          <TicketBody className="gap-3 px-5 py-7 sm:px-10 sm:py-10">
            <TicketDescription className="font-type uppercase tracking-wider text-xs text-pencil-text">
              Admit one new project
            </TicketDescription>
            <Lettering
              as="h2"
              id="final-cta-heading"
              size="md"
              tone="marker"
              wobble={0.3}
              seed="cta-title"
              className="text-3xl sm:text-5xl lg:text-[3.25rem] text-start leading-[1.04]"
            >
              Let&rsquo;s build something useful for your business.
            </Lettering>
            <p className="max-w-xl font-hand text-base sm:text-lg text-ink-soft leading-relaxed">
              Share your idea, current workflow bottleneck, or website goals. Talk directly with our engineering team — zero fluff or pushy sales scripts.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => openInquiry("Website Development")}
              >
                <span>Discuss Your Project</span>
                <Icon name="arrow-right" />
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={siteConfig.brand.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="message-circle" />
                  <span>Chat on WhatsApp</span>
                </a>
              </Button>
            </div>
          </TicketBody>
          <TicketStub className="hidden sm:flex gap-1.5">
            <Mascot pose="celebrate" size={84} />
            <TicketNumber>No. 2026</TicketNumber>
          </TicketStub>
        </Ticket>

        <Sticker
          name="party-popper"
          size={72}
          rotate={-14}
          className="pointer-events-none hidden sm:block absolute -start-5 -top-8"
        />
      </div>
    </section>
  );
};

export default FinalCtaSection;
