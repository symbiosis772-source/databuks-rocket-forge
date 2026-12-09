import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/config/siteConfig";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FaqSection: React.FC = () => {
  return (
    <section className="bg-[#FFFEFA] dark:bg-[#12221E] py-16 md:py-24 border-b border-[#D7DFD8] dark:border-[#2F4940] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2E9] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] text-[#146B58] dark:text-[#B3F5DA] text-xs font-semibold mb-3 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Common Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9]">
              Frequently asked questions.
            </h2>
            <p className="text-base sm:text-[17px] text-[#52605B] dark:text-[#B1C7BE] mt-2.5">
              Clear answers about our development process, estimates, and upcoming products.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {siteConfig.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-[#D7DFD8] dark:border-[#2F4940] rounded-xl px-5 bg-[#F5F2E9] dark:bg-[#0B1513] data-[state=open]:border-[#146B58] dark:data-[state=open]:border-[#B3F5DA] transition-colors duration-200"
                >
                  <AccordionTrigger className="text-left font-sans text-base font-semibold text-[#0B1513] dark:text-[#F5F2E9] py-4 hover:no-underline hover:text-[#146B58] dark:hover:text-[#B3F5DA] transition-colors duration-150">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] text-[#52605B] dark:text-[#B1C7BE] leading-relaxed pb-4 pt-1">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center text-sm text-[#52605B] dark:text-[#B1C7BE]">
              Have another question about your project?{" "}
              <Link
                to="/contact"
                className="text-[#146B58] dark:text-[#B3F5DA] font-semibold underline hover:opacity-80 focus-ring rounded"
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
