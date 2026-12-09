import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="bg-[#70283D] dark:bg-[#3B1521] text-[#FFF5EE] py-16 md:py-24 border-b border-[#561D2E] dark:border-[#50363F] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center">
        <RevealGroup className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFF5EE]">
            Let’s build something useful for your business.
          </h2>
          <p className="text-base sm:text-[17px] text-[#F0D5C4] leading-relaxed max-w-xl mx-auto">
            A business website, custom software or an AI-powered workflow—start with a straightforward conversation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-5">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-[#70283D] bg-[#FBF3EB] hover:bg-[#FFF5EE] rounded-xl shadow-subtle transition-colors duration-200 focus-ring group"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
            </Link>

            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#FFF5EE] bg-transparent hover:bg-white/10 border border-[#F0D5C4]/70 hover:border-[#FFF5EE] rounded-xl transition-colors duration-200 focus-ring"
            >
              <MessageSquare className="w-5 h-5 text-[#F0D5C4]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-3 text-xs sm:text-sm text-[#F0D5C4]/85">
            {siteConfig.brand.supportedLanguages} • Based in {siteConfig.brand.city}, India. Working worldwide.
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default FinalCtaSection;
