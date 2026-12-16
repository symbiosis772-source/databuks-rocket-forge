import React from "react";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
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

  return (
    <section className="py-12 sm:py-16 px-3 sm:px-6" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] items-start">
        <div className="space-y-8">
          <header className="space-y-4">
            <Lettering
              as="h2"
              id="faq-heading"
              size="lg"
              tone="grass"
              wobble={0.35}
              seed="faq-h2"
              className="text-4xl sm:text-5xl"
            >
              Questions, answered
            </Lettering>
            <p className="text-lg text-ink-soft leading-relaxed">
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
        <Paper
          stock="paper"
          rules="ruled"
          tape="corner"
          tapeKind="masking"
          seed="faq-ruled-sheet"
          className="pt-4 pe-5 pb-8 ps-14 text-[17px] leading-7"
        >
          <p className="font-type text-sm leading-7 text-pencil-text">
            Frequently asked • Studio notes
          </p>
          <Accordion type="single" collapsible defaultValue="q1" className="w-full">
            {HOMEPAGE_FAQS.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="pb-0 [&>[data-slot=accordion-rule]]:hidden">
                <AccordionTrigger className="min-h-14 items-end pt-6 pb-0 text-[17px] leading-7 font-bold text-ink text-left [&:not(:focus-visible)]:outline-transparent [&>[data-chevron]]:mt-0 [&>[data-chevron]]:mb-1.5">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-0 pt-2 text-[16px] leading-7 text-ink-soft">
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Paper>
      </div>
    </section>
  );
};

export default FaqSection;
