import React from "react";
import { siteConfig } from "@/config/siteConfig";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export const FaqSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E4E4E7]">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6 md:px-8 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Helpful details before we start
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {siteConfig.faqs.map((faq, idx) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${idx}`}
              className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFC] px-6 transition-colors data-[state=open]:bg-white data-[state=open]:border-[#DBEAFE] data-[state=open]:shadow-subtle"
            >
              <AccordionTrigger className="text-left text-base sm:text-lg font-semibold text-[#0F172A] hover:text-[#2563EB] hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-[#475569] leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
