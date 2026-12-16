import React, { useRef } from "react";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Mascot } from "@/components/ui/mascot";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const HOMEPAGE_FAQS = [
  {
    id: "q1",
    q: "What kinds of businesses do you work with?",
    a: "We work with founders, service businesses, B2B distributors, real estate platforms, publications, and SaaS teams across India and worldwide who need websites, custom software, or practical workflow automation.",
  },
  {
    id: "q2",
    q: "How is project pricing structured?",
    a: "Every project starts with a written scope defining exact pages, screens, integrations, and milestones. Fixed-scope pricing is shared clearly before build starts — no hidden monthly lock-ins.",
  },
  {
    id: "q3",
    q: "Will we own our website, app, and source code?",
    a: "Yes. Upon completion and handover, you retain full ownership of your repository, custom software code, domains, and cloud deployments.",
  },
  {
    id: "q4",
    q: "How do your AI and automation systems stay reliable?",
    a: "We ground RAG systems strictly on your approved company documents with source citations, and configure deterministic fallbacks and explicit human handover whenever an agent encounters an edge case.",
  },
  {
    id: "q5",
    q: "Are Sales Agent and Customizable Voice Agent ready yet?",
    a: "Both are active upcoming in-house products marked Coming soon on our Products page. You can inspect early prototypes and contact us to discuss early workflow pilots.",
  },
];

export const FaqSection: React.FC = () => {
  const { openInquiry } = useInquiry();
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 px-3 sm:px-6" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] items-start">
        <div data-gsap-reveal className="min-w-0 space-y-6">
          <header className="space-y-3">
            <Lettering
              as="h2"
              id="faq-heading"
              size="lg"
              tone="grass"
              wobble={0.3}
              seed="faq-h2"
              className="text-3xl sm:text-5xl leading-[1.05]"
            >
              Questions, answered
            </Lettering>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
              Clear answers about scope, code ownership, automation safety, and working with DataBuks.
            </p>
          </header>

          <IndexCard flag="tangerine" seed="faq-help-card" className="min-h-0 max-w-none">
            <IndexCardHeader>
              <IndexCardTitle>
                <h3 className="inline">Still deciding?</h3>
              </IndexCardTitle>
              <Mascot pose="think" size={44} className="-mb-0.5 me-6" />
            </IndexCardHeader>
            <IndexCardContent className="text-[15px] leading-6 text-ink-soft">
              Write to us with a quick note about what you want to improve — we will reply with honest recommendations.
            </IndexCardContent>
            <IndexCardFooter className="pt-3 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="link"
                size="sm"
                className="-ms-3"
                onClick={() => openInquiry("Website Development")}
              >
                <Icon name="mail" />
                <span>Send a quick brief</span>
              </Button>
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="text-xs font-type text-ink-muted underline"
              >
                {siteConfig.brand.email}
              </a>
            </IndexCardFooter>
          </IndexCard>
        </div>

        {/* Ruled Notebook FAQ Accordion Sheet */}
        <div data-gsap-reveal className="min-w-0">
          <Paper
          stock="paper"
          rules="ruled"
          tape="top"
          tapeKind="masking"
          seed="faq-ruled-sheet"
          className="min-w-0 pt-5 pe-4 ps-6 sm:pe-6 sm:ps-14 pb-8 text-[16px] sm:text-[17px] leading-7"
        >
          <p className="font-type text-xs sm:text-sm leading-7 text-pencil-text">
            Frequently asked • Studio notes
          </p>
          <Accordion type="single" collapsible defaultValue="q1" className="w-full">
            {HOMEPAGE_FAQS.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="pb-0 [&>[data-slot=accordion-rule]]:hidden">
                <AccordionTrigger className="py-4 text-[15px] sm:text-[17px] leading-snug font-bold text-ink text-left [&:not(:focus-visible)]:outline-transparent">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-3 pt-1 text-[15px] sm:text-[16px] leading-relaxed text-ink-soft">
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Paper>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
