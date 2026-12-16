import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import { useInquiry } from "@/context/InquiryContext";

export const FinalCtaSection: React.FC = () => {
  const { openInquiry } = useInquiry();

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="rounded-3xl bg-gradient-to-br from-[#EFF6FF] via-white to-[#EEF2FF] border border-[#DBEAFE] p-8 sm:p-12 md:p-14 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
              Ready to Build
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Let&apos;s build software that{" "}
              <span className="font-serif italic font-normal text-[#2563EB]">
                actually moves your business.
              </span>
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Share your requirements directly with our engineering team. English and Hindi consultations available worldwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => openInquiry("Web Platforms")}
              className="btn-primary px-7 py-3.5 text-sm sm:text-base group"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
            </button>
            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-3.5 text-sm sm:text-base"
            >
              <MessageSquare className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default FinalCtaSection;
