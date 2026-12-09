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
      className="bg-[#FFFEFA] dark:bg-[#12221E] py-16 md:py-24 border-b border-[#D7DFD8] dark:border-[#2F4940] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA] block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] lg:leading-[1.12] font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9]">
            Four practical ways we build for your business.
          </h2>
          <p className="text-base sm:text-[17px] text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
            From your public website to internal systems, automations and AI assistants grounded in your business data.
          </p>
        </RevealGroup>

        {/* Four Open Editorial Rows with Fine Dividers */}
        <div className="border-y border-[#D7DFD8] dark:border-[#2F4940] divide-y divide-[#D7DFD8] dark:divide-[#2F4940]">
          {services.map((service) => (
            <div
              key={service.path}
              className="group relative transition-colors duration-200 hover:bg-[#F5F2E9] focus-within:bg-[#F5F2E9] dark:hover:bg-[#0B1513]/65 dark:focus-within:bg-[#0B1513]/65 -mx-3 sm:-mx-4 px-3 sm:px-4 rounded-xl"
            >
              <Link
                to={service.path}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 sm:py-8 items-start lg:items-center focus-ring rounded-xl"
              >
                {/* Index & Title */}
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="text-xs font-mono font-semibold text-[#146B58] dark:text-[#B3F5DA] shrink-0">
                    {service.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9] group-hover:text-[#146B58] dark:group-hover:text-[#B3F5DA] transition-colors duration-200">
                    {service.title}
                  </h3>
                </div>

                {/* Business Outcome + Practical Example */}
                <div className="lg:col-span-5 space-y-1.5 pl-8 lg:pl-0">
                  <p className="text-base text-[#0B1513] dark:text-[#F5F2E9] leading-relaxed">
                    {service.outcome}
                  </p>
                  <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                    {service.example}
                  </p>
                </div>

                {/* Clear Route Link */}
                <div className="lg:col-span-3 flex lg:justify-end pl-8 lg:pl-0 pt-1 lg:pt-0">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#146B58] dark:text-[#B3F5DA] group-hover:underline">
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
