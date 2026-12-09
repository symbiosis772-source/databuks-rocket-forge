import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="bg-[#FFFAF6] dark:bg-[#2C1721] py-16 md:py-24 border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8 text-center">
        <RevealGroup className="max-w-2xl mx-auto space-y-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] block">
            Start a Conversation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.12] font-bold tracking-tight text-[#2B191F] dark:text-[#FFF1E8]">
            Let’s build something useful for your business.
          </h2>
          <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed max-w-xl mx-auto">
            A business website, custom software or an AI workflow—tell us what you want to improve and get a clear written scope.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
            <Link
              to="/contact"
              className="w-full sm:w-auto btn-primary px-7 py-3.5 text-base group"
            >
              <span>Discuss Your Project</span>
              <span className="btn-arrow-slot" aria-hidden="true">
                <ArrowRight className="w-4 h-4 btn-arrow-primary" />
                <ArrowRight className="w-4 h-4 btn-arrow-incoming" />
              </span>
            </Link>

            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-secondary px-6 py-3.5 text-base"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-2 text-xs sm:text-sm text-[#665057] dark:text-[#D3B9BF]">
            {siteConfig.brand.supportedLanguages} • Based in {siteConfig.brand.city}, India. Working worldwide.
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default FinalCtaSection;
