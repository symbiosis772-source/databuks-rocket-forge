import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const HomeServices: React.FC = () => {
  const services = [
    {
      number: "01",
      title: "Websites",
      path: "/services/website-development",
      linkLabel: "Explore website development",
      outcome: "Give visitors clarity on what you offer and a direct path to get in touch.",
      example: "Example: Business websites, product catalogues and conversion-focused enquiry pages.",
    },
    {
      number: "02",
      title: "Apps & Custom Software",
      path: "/services/app-software-development",
      linkLabel: "Explore custom software",
      outcome: "Give customers or your team a system shaped around how work actually runs.",
      example: "Example: Booking portals, client dashboards and custom operational applications.",
    },
    {
      number: "03",
      title: "Automation",
      path: "/services/business-automation",
      linkLabel: "Explore business automation",
      outcome: "Connect your tools so updates, notifications and handoffs happen without manual re-entry.",
      example: "Example: Enquiry routing to CRM, invoice syncing and scheduled status updates.",
    },
    {
      number: "04",
      title: "AI Agents & RAG",
      path: "/services/ai-agents",
      linkLabel: "Explore AI agents & RAG",
      outcome: "Put approved company knowledge and bounded workflows to work with human oversight.",
      example: "Example: Internal document assistants, support lookup and structured enquiry triage.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] dark:bg-[#1E253C] py-16 md:py-24 border-b border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#3D429D] dark:text-[#C8CBFF] block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] lg:leading-[1.12] font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3]">
            Four practical ways we build for your business.
          </h2>
          <p className="text-base sm:text-[17px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
            From your public website to internal systems, automations and AI assistants grounded in your business data.
          </p>
        </RevealGroup>

        {/* Four Open Editorial Rows with Thin Dividers & Soft Periwinkle Tint */}
        <div className="border-y border-[#D6DDEA] dark:border-[#313C59] divide-y divide-[#D6DDEA] dark:divide-[#313C59]">
          {services.map((service) => (
            <div
              key={service.path}
              className="group relative transition-colors duration-200 hover:bg-[#EBEAFC]/55 focus-within:bg-[#EBEAFC]/55 dark:hover:bg-[#14182A]/75 dark:focus-within:bg-[#14182A]/75 -mx-3 sm:-mx-4 px-3 sm:px-4 rounded-xl"
            >
              <Link
                to={service.path}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 sm:py-8 items-start lg:items-center focus-ring rounded-xl"
              >
                {/* Index & Title */}
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="text-xs font-mono font-semibold text-[#3D429D] dark:text-[#C8CBFF] shrink-0">
                    {service.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3] group-hover:text-[#3D429D] dark:group-hover:text-[#C8CBFF] transition-colors duration-200">
                    {service.title}
                  </h3>
                </div>

                {/* Business Outcome + Practical Example */}
                <div className="lg:col-span-5 space-y-1.5 pl-8 lg:pl-0">
                  <p className="text-base text-[#202640] dark:text-[#FAF8F3] leading-relaxed">
                    {service.outcome}
                  </p>
                  <p className="text-sm text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
                    {service.example}
                  </p>
                </div>

                {/* Clear Route Link */}
                <div className="lg:col-span-3 flex lg:justify-end pl-8 lg:pl-0 pt-1 lg:pt-0">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#3D429D] dark:text-[#C8CBFF] group-hover:underline">
                    <span>{service.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
