import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/config/siteConfig";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FaqSection: React.FC = () => {
  return (
    <section className="bg-[#FBF3EB] dark:bg-[#191214] py-16 md:py-24 border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F1E2D6] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold mb-3 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
              <span>Common Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
              Frequently asked questions.
            </h2>
            <p className="text-base sm:text-[17px] text-[#705D60] dark:text-[#D1BDBF] mt-2.5">
              Straightforward answers about our development process, estimates, and upcoming products.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {siteConfig.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-[#DDC7C1] dark:border-[#50363F] rounded-xl px-5 bg-[#FFFCF8] dark:bg-[#2D2025] data-[state=open]:border-[#70283D] dark:data-[state=open]:border-[#D6A0AB] data-[state=open]:shadow-subtle transition-colors duration-200"
                >
                  <AccordionTrigger className="text-left font-sans text-base font-semibold text-[#302125] dark:text-[#FFF5EE] py-4 hover:no-underline hover:text-[#70283D] dark:hover:text-[#F0D5C4] transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed pb-4 pt-1">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center text-sm text-[#705D60] dark:text-[#D1BDBF]">
              Have another question about your project?{" "}
              <Link
                to="/contact"
                className="text-[#70283D] dark:text-[#F0D5C4] font-semibold underline hover:opacity-80 focus-ring rounded"
              >
                Ask our team directly
              </Link>{" "}
              or chat with us on WhatsApp.
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default FaqSection;
