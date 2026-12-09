import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/config/siteConfig";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FaqSection: React.FC = () => {
  return (
    <section className="bg-[#FAF8F3] dark:bg-[#1E253C] py-16 md:py-24 border-b border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBEAFC] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] text-[#3D429D] dark:text-[#C8CBFF] text-xs font-semibold mb-3 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Common Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3]">
              Frequently asked questions.
            </h2>
            <p className="text-base sm:text-[17px] text-[#505B72] dark:text-[#B8C3DC] mt-2.5">
              Clear answers about our development process, estimates, and upcoming products.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {siteConfig.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-[#D6DDEA] dark:border-[#313C59] rounded-xl px-5 bg-[#FFFFFF] dark:bg-[#14182A] data-[state=open]:border-[#3D429D] dark:data-[state=open]:border-[#C8CBFF] transition-colors duration-200"
                >
                  <AccordionTrigger className="text-left font-sans text-base font-semibold text-[#202640] dark:text-[#FAF8F3] py-4 hover:no-underline hover:text-[#3D429D] dark:hover:text-[#C8CBFF] transition-colors duration-150">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed pb-4 pt-1">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center text-sm text-[#505B72] dark:text-[#B8C3DC]">
              Have another question about your project?{" "}
              <Link
                to="/contact"
                className="text-[#3D429D] dark:text-[#C8CBFF] font-semibold underline hover:opacity-80 focus-ring rounded"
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
