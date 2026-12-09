import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Globe, Layers, Workflow, Bot } from "lucide-react";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const HomeServices: React.FC = () => {
  const services = [
    {
      title: "Website Development",
      path: "/services/website-development",
      linkLabel: "Explore website development",
      icon: Globe,
      explanation: "Help customers understand your business and take the next step.",
      examples: [
        "Business websites and digital catalogues",
        "Online stores and enquiry pages",
      ],
    },
    {
      title: "Apps & Custom Software",
      path: "/services/app-software-development",
      linkLabel: "Explore custom software",
      icon: Layers,
      explanation: "Give customers or your team a system built around their daily tasks.",
      examples: [
        "Booking tools and customer portals",
        "Operational dashboards and order systems",
      ],
    },
    {
      title: "Automation & Integrations",
      path: "/services/business-automation",
      linkLabel: "Explore automation",
      icon: Workflow,
      explanation: "Connect your tools and reduce repetitive manual updates.",
      examples: [
        "Enquiry routing and CRM updates",
        "Invoice sync and recurring reports",
      ],
    },
    {
      title: "AI Agents & RAG Systems",
      path: "/services/ai-agents",
      linkLabel: "Explore AI agents",
      icon: Bot,
      explanation: "Add grounded AI assistance to defined business workflows.",
      examples: [
        "Knowledge search across manuals and guides",
        "Enquiry triage with direct human handover",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#F1E2D6] dark:bg-[#24191D] py-16 md:py-24 border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
            Practical software built around your business.
          </h2>
          <p className="text-base sm:text-[17px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
            Websites, custom applications, automations and AI assistants designed for clarity and everyday reliability.
          </p>
        </RevealGroup>

        {/* Balanced 2x2 Cream Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <SpotlightCard
                key={service.path}
                className="rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] p-6 sm:p-8 shadow-card flex flex-col justify-between group"
              >
                <div className="flex flex-col h-full justify-between space-y-5">
                  <div className="space-y-4">
                    {/* Small Coordinated Maroon & Rose Icon Frame */}
                    <div className="w-11 h-11 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#70283D] dark:text-[#F0D5C4]" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                        <Link
                          to={service.path}
                          className="hover:underline focus-ring rounded"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="text-base text-[#302125] dark:text-[#FFF5EE]/90 leading-relaxed">
                        {service.explanation}
                      </p>
                    </div>

                    <ul className="space-y-2 text-sm sm:text-[15px] text-[#705D60] dark:text-[#D1BDBF] pt-1">
                      {service.examples.map((example) => (
                        <li key={example} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#DDC7C1] dark:border-[#50363F]">
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#70283D] dark:text-[#F0D5C4] hover:underline focus-ring rounded"
                    >
                      <span>{service.linkLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
