import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/config/siteConfig";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FaqSection: React.FC = () => {
  return (
    <section className="bg-[#F8EDE4] dark:bg-[#1C1117] py-16 md:py-24 border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] text-[#74243D] dark:text-[#EFBAC6] text-xs font-semibold mb-3 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#C87D55] dark:text-[#EFBAC6]" />
              <span>Common Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#2B191F] dark:text-[#FFF1E8]">
              Frequently asked questions.
            </h2>
            <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] mt-2.5">
              Clear answers about our development process, estimates, and upcoming products.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {siteConfig.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-[#DFCBC5] dark:border-[#65404D] rounded-xl px-5 bg-[#FFFAF6] dark:bg-[#2C1721] data-[state=open]:border-[#74243D] dark:data-[state=open]:border-[#EFBAC6] data-[state=open]:shadow-subtle transition-colors duration-200"
                >
                  <AccordionTrigger className="text-left font-sans text-base font-semibold text-[#2B191F] dark:text-[#FFF1E8] py-4 hover:no-underline hover:text-[#74243D] dark:hover:text-[#EFBAC6] transition-colors duration-150">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed pb-4 pt-1">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center text-sm text-[#665057] dark:text-[#D3B9BF]">
              Have another question about your project?{" "}
              <Link
                to="/contact"
                className="text-[#74243D] dark:text-[#EFBAC6] font-semibold underline hover:opacity-80 focus-ring rounded"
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
