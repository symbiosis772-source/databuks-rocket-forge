import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="bg-[#EDF1FC] dark:bg-[#10172A] text-[#15203A] dark:text-[#F4F7FF] py-16 md:py-24 relative overflow-hidden border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      {/* Soft radial lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[280px] rounded-full bg-[#5146E5]/[0.07] dark:bg-[#635BFF]/[0.14] blur-[90px] pointer-events-none"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 relative z-10 text-center">
        <RevealGroup className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
            What would you like to build?
          </h2>
          <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed max-w-xl mx-auto">
            A business website, custom software or an AI-powered workflow—start with a straightforward conversation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-5">
            <Link
              to="/contact"
              className="w-full sm:w-auto btn-primary px-7 py-3.5 text-base group"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
            </Link>

            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-secondary px-6 py-3.5 text-base bg-[#FFFFFF]/70 dark:bg-[#151E33]/70"
            >
              <MessageSquare className="w-5 h-5 text-[#087C8B] dark:text-[#62DDEB]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-3 text-xs text-[#52617B] dark:text-[#B6C2D9]">
            {siteConfig.brand.supportedLanguages} • Based in {siteConfig.brand.city}, India. Working worldwide.
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default FinalCtaSection;
