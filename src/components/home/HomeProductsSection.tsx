import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Mic, ExternalLink, CheckCircle2 } from "lucide-react";
import { MOTION_EASE, RevealGroup } from "@/components/motion/MotionPrimitives";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

export const HomeProductsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { openInquiry } = useInquiry();

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFC] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-12">
        <RevealGroup className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
              <span>Products</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#2563EB] text-white font-bold">
                NEW
              </span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Flagship AI products in development
            </h2>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
              Alongside bespoke client systems, our studio is engineering modular conversational tools shaped around real sales and customer workflows.
            </p>
          </div>

          <Link
            to="/products"
            className="btn-secondary px-5 py-2.5 text-sm shrink-0 group self-start md:self-auto"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
          </Link>
        </RevealGroup>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {siteConfig.inHouseProducts.map((prod, idx) => {
            const Icon = idx === 0 ? Bot : Mic;
            return (
              <motion.article
                key={prod.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE }}
                className="card-interactive p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-[11px] font-bold uppercase">
                        NEW
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] text-[11px] font-semibold">
                        {prod.statusBadge}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#0F172A]">{prod.name}</h3>
                    <p className="text-sm font-medium text-[#2563EB]">{prod.headline}</p>
                    <p className="text-sm text-[#475569] leading-relaxed">{prod.description}</p>
                  </div>

                  {/* Clean SaaS Concept UI Preview Strip */}
                  <div className="p-4 rounded-2xl bg-[#FAFAFC] border border-[#E4E4E7] space-y-2.5">
                    {prod.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F172A]">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-5 border-t border-[#E4E4E7]">
                  <button
                    type="button"
                    onClick={() => openInquiry(prod.name)}
                    className="btn-primary px-4 py-2.5 text-xs sm:text-[13px] group whitespace-nowrap"
                  >
                    <span>Enquire About {prod.name}</span>
                    <ArrowRight className="w-4 h-4 btn-arrow-shift" />
                  </button>
                  <a
                    href={prod.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-4 py-2.5 text-xs sm:text-[13px] whitespace-nowrap"
                  >
                    <span>{prod.prototypeLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeProductsSection;
