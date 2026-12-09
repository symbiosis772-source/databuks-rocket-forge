import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/config/siteConfig";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FaqSection: React.FC = () => {
  return (
    <section className="bg-[#F7F9FF] dark:bg-[#080C18] py-16 md:py-24 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF1FC] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-xs font-semibold mb-3 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
              <span>Common Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] lg:leading-[1.15] font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
              Frequently asked questions.
            </h2>
            <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] mt-2.5">
              Straightforward answers about our development approach, scope estimation, and upcoming products.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {siteConfig.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-[#D9E1F1] dark:border-[#2B3853] rounded-xl px-5 bg-[#FFFFFF] dark:bg-[#151E33] data-[state=open]:border-[#5146E5] dark:data-[state=open]:border-[#635BFF] data-[state=open]:shadow-subtle transition-colors duration-200"
                >
                  <AccordionTrigger className="text-left font-sans text-base font-semibold text-[#15203A] dark:text-[#F4F7FF] py-4 hover:no-underline hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed pb-4 pt-1">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center text-xs md:text-sm text-[#52617B] dark:text-[#B6C2D9]">
              Have another question about your specific workflow?{" "}
              <Link
                to="/contact"
                className="text-[#5146E5] dark:text-[#62DDEB] font-semibold underline hover:opacity-80 focus-ring rounded"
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
