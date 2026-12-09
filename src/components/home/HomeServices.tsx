import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";
import {
  WebsiteServiceIllustration,
  AppServiceIllustration,
  AutomationServiceIllustration,
  AiServiceIllustration,
} from "@/components/illustrations/ServiceIllustrations";

export const HomeServices: React.FC = () => {
  const services = [
    {
      title: "Websites & E-commerce",
      path: "/services/website-development",
      linkLabel: "Explore website development",
      benefit: "Help customers understand your business and take the next step.",
      examples: [
        "Company websites and product catalogues",
        "Online storefronts and enquiry pages",
      ],
      illustration: <WebsiteServiceIllustration compact />,
    },
    {
      title: "Apps & Custom Software",
      path: "/services/app-software-development",
      linkLabel: "Explore custom software",
      benefit: "Give customers or your team a system tailored to their daily tasks.",
      examples: [
        "Customer portals and booking platforms",
        "Operational dashboards and internal tools",
      ],
      illustration: <AppServiceIllustration compact />,
    },
    {
      title: "Automation & Integrations",
      path: "/services/business-automation",
      linkLabel: "Explore automation",
      benefit: "Connect your tools and eliminate repetitive manual updates.",
      examples: [
        "Enquiry routing and instant team alerts",
        "CRM sync, invoicing and recurring reports",
      ],
      illustration: <AutomationServiceIllustration compact />,
    },
    {
      title: "AI Agents & RAG Systems",
      path: "/services/ai-agents",
      linkLabel: "Explore AI agents",
      benefit: "Add dependable AI assistance grounded in your documents and rules.",
      examples: [
        "Knowledge search across company manuals",
        "Enquiry triage with direct human handover",
      ],
      illustration: <AiServiceIllustration compact />,
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#EDF1FC] dark:bg-[#10172A] py-16 md:py-24 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] lg:leading-[1.15] font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
            Useful software built around your operations.
          </h2>
          <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
            Practical websites, custom applications, automations and AI assistants designed for clarity and everyday reliability.
          </p>
        </RevealGroup>

        {/* Balanced 2x2 Desktop Arrangement */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {services.map((service) => (
            <SpotlightCard
              key={service.path}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] p-6 sm:p-7 shadow-card flex flex-col justify-between group"
            >
              <div className="flex flex-col h-full justify-between space-y-5">
                <div className="space-y-4">
                  {/* Coordinated Dimensional Service Illustration */}
                  <div className="transition-transform duration-200 group-hover:scale-[1.01]">
                    {service.illustration}
                  </div>

                  {/* Title & Benefit */}
                  <div className="space-y-1.5 pt-1">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                      <Link
                        to={service.path}
                        className="hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                      {service.benefit}
                    </p>
                  </div>

                  {/* Two Practical Examples */}
                  <ul className="space-y-2 text-xs sm:text-sm text-[#15203A] dark:text-[#F4F7FF] pt-1">
                    {service.examples.map((example) => (
                      <li key={example} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visible Service Link */}
                <div className="pt-4 border-t border-[#D9E1F1] dark:border-[#2B3853]">
                  <Link
                    to={service.path}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#5146E5] dark:text-[#62DDEB] hover:underline focus-ring rounded"
                  >
                    <span>{service.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
