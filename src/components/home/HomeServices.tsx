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
      className="bg-[#FFFAF6] dark:bg-[#2C1721] py-16 md:py-24 border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#2B191F] dark:text-[#FFF1E8]">
            Four practical ways we build for your business.
          </h2>
          <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
            From your public website to internal systems, automations and AI assistants grounded in your business data.
          </p>
        </RevealGroup>

        {/* Four Open Rows with Fine Dividers (Evermade Reference) */}
        <div className="border-y border-[#DFCBC5] dark:border-[#65404D] divide-y divide-[#DFCBC5] dark:divide-[#65404D]">
          {services.map((service) => (
            <div
              key={service.path}
              className="group relative transition-colors duration-200 hover:bg-[#F8EDE4]/85 focus-within:bg-[#F8EDE4]/85 dark:hover:bg-[#37101E]/55 dark:focus-within:bg-[#37101E]/55 -mx-3 sm:-mx-4 px-3 sm:px-4 rounded-xl"
            >
              <Link
                to={service.path}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 sm:py-8 items-start lg:items-center focus-ring rounded-xl"
              >
                {/* Index & Title */}
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="text-xs font-mono font-semibold text-[#C87D55] dark:text-[#EFBAC6] shrink-0">
                    {service.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#2B191F] dark:text-[#FFF1E8] group-hover:text-[#74243D] dark:group-hover:text-[#EFBAC6] transition-colors duration-200">
                    {service.title}
                  </h3>
                </div>

                {/* Business Outcome + One Practical Example */}
                <div className="lg:col-span-5 space-y-1.5 pl-8 lg:pl-0">
                  <p className="text-base text-[#2B191F] dark:text-[#FFF1E8] leading-relaxed">
                    {service.outcome}
                  </p>
                  <p className="text-sm text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
                    {service.example}
                  </p>
                </div>

                {/* Clear Route Link */}
                <div className="lg:col-span-3 flex lg:justify-end pl-8 lg:pl-0 pt-1 lg:pt-0">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#74243D] dark:text-[#FFF1E8] group-hover:underline">
                    <span>{service.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[4px] group-focus-visible:translate-x-[4px]" />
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
