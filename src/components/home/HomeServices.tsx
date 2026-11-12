import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import WebsiteDevelopmentAnimation from "@/components/animations/WebsiteDevelopmentAnimation";
import AppSoftwareAnimation from "@/components/animations/AppSoftwareAnimation";
import AutomationWorkflowAnimation from "@/components/animations/AutomationWorkflowAnimation";
import AiRagAssistantAnimation from "@/components/animations/AiRagAssistantAnimation";

export const HomeServices: React.FC = () => {
  const services = [
    {
      number: "01",
      title: "Website Development",
      slug: "website-development",
      path: "/services/website-development",
      explanation: "Help customers understand your business and take the next step.",
      examples: [
        "Business websites and digital catalogues",
        "Online stores and enquiry landing pages",
      ],
      renderVisual: () => <WebsiteDevelopmentAnimation />,
    },
    {
      number: "02",
      title: "Apps & Custom Software",
      slug: "app-software-development",
      path: "/services/app-software-development",
      explanation: "Give customers or your team a system built around their tasks.",
      examples: [
        "Booking tools and customer self-service portals",
        "Operational dashboards and distributor portals",
      ],
      renderVisual: () => <AppSoftwareAnimation />,
    },
    {
      number: "03",
      title: "Automation & Integrations",
      slug: "business-automation",
      path: "/services/business-automation",
      explanation: "Connect your tools and reduce repeated manual steps.",
      examples: [
        "Enquiry routing and instant WhatsApp alerts",
        "CRM updates, invoice sync and recurring reports",
      ],
      renderVisual: () => <AutomationWorkflowAnimation />,
    },
    {
      number: "04",
      title: "AI Agents",
      slug: "ai-agents",
      path: "/services/ai-agents",
      explanation: "Add AI assistance to defined business workflows.",
      examples: [
        "Knowledge search across company manuals and catalogues",
        "Enquiry assistance with direct handover to human staff",
      ],
      renderVisual: () => <AiRagAssistantAnimation />,
    },
  ];

  return (
    <section id="services" className="bg-[#F1F1F1] dark:bg-[#111111] py-16 md:py-24 border-b border-[#DADADA] dark:border-[#303030] transition-colors">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading, Subtitle & Primary Link */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#555555] dark:text-[#B5B5B5] block">
                What We Build
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.14] font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
                Useful technology. Built around your business.
              </h2>
              <p className="text-base sm:text-lg text-[#555555] dark:text-[#B5B5B5] leading-relaxed pt-1">
                From high-conversion websites to internal tools and automated pipelines, we deliver practical engineering shaped around how your business actually operates.
              </p>
            </div>

            <div className="pt-1">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] dark:text-[#F5F5F5] hover:underline group transition-colors"
              >
                <span>Explore all service specifications</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Service Rows */}
          <div className="lg:col-span-7 divide-y divide-[#DADADA] dark:divide-[#303030]">
            {services.map((item) => (
              <div
                key={item.number}
                className="py-7 md:py-8 first:pt-0 last:pb-0 space-y-4 group"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm font-bold text-[#111111] dark:text-[#F5F5F5]">
                    {item.number}
                  </span>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>View Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F5F5] tracking-tight mb-2">
                    <Link to={item.path} className="hover:underline transition-colors">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-base text-[#555555] dark:text-[#B5B5B5] leading-relaxed">
                    {item.explanation}
                  </p>
                </div>

                {/* Practical Examples */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#555555] dark:text-[#B5B5B5] block">
                    Practical examples:
                  </span>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#111111] dark:text-[#F5F5F5]">
                    {item.examples.map((example) => (
                      <li key={example} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5] shrink-0" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Coordinated Animated Service Visual */}
                <div className="pt-2">
                  {item.renderVisual()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
