import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Globe, Layers, Workflow, Cpu } from "lucide-react";
import { MOTION_EASE, RevealGroup } from "@/components/motion/MotionPrimitives";

const BENTO_SERVICES = [
  {
    title: "Web Platforms",
    path: "/services/website-development",
    icon: Globe,
    description:
      "Fast, editorial websites, landing pages, and e-commerce storefronts structured to convert visitors into qualified enquiries.",
    examples: "Business sites • Product catalogs • Storefronts",
  },
  {
    title: "Custom Software",
    path: "/services/app-software-development",
    icon: Layers,
    description:
      "Role-based customer portals, distributor dashboards, and internal ERPs engineered around your team's daily tasks.",
    examples: "Client portals • Dealer ERPs • Booking tools",
  },
  {
    title: "AI & Automation",
    path: "/services/business-automation",
    icon: Workflow,
    description:
      "Connect your forms, CRMs, WhatsApp notifications, and RAG document search to eliminate repetitive manual updates.",
    examples: "CRM routing • Knowledge search • Alerts",
  },
  {
    title: "Product Engineering",
    path: "/services/ai-agents",
    icon: Cpu,
    description:
      "End-to-end SaaS MVPs, bounded AI agent integrations, and scalable API architecture shipped cleanly with full code handover.",
    examples: "SaaS MVPs • AI workflows • Clean APIs",
  },
];

export const HomeServices: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFC] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-12">
        <RevealGroup className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Four practical ways we build for growth
            </h2>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
              Practical software systems tailored to your business model, without bloated retainers or technical complexity.
            </p>
          </div>

          <Link
            to="/services"
            className="btn-secondary px-5 py-2.5 text-sm shrink-0 group self-start md:self-auto"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
          </Link>
        </RevealGroup>

        {/* 4-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENTO_SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: MOTION_EASE }}
              >
                <Link
                  to={svc.path}
                  className="group card-interactive p-6 h-full flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#475569] font-medium leading-snug">{svc.examples}</span>
                    <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0 btn-arrow-shift" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
