import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, Workflow, BookOpen } from "lucide-react";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const ProblemSolutionSection: React.FC = () => {
  const needs = [
    {
      need: "A clearer online presence",
      solution:
        "A fast, well-structured website that explains what you do and makes it easy for visitors to get in touch.",
      serviceName: "Website Development",
      link: "/services/website-development",
      icon: Globe,
    },
    {
      need: "Less repetitive manual work",
      solution:
        "Connected forms, CRM records, spreadsheets and team notifications so updates happen reliably without copy-pasting.",
      serviceName: "Automation & Integrations",
      link: "/services/business-automation",
      icon: Workflow,
    },
    {
      need: "Easier access to business knowledge",
      solution:
        "A searchable assistant grounded in your approved guides and manuals, with clear source links and human escalation.",
      serviceName: "AI Agents & RAG Systems",
      link: "/services/ai-agents",
      icon: BookOpen,
    },
  ];

  return (
    <section className="bg-[#F8EDE4] dark:bg-[#1C1117] py-16 md:py-24 border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] block">
            Where We Help
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#74243D] dark:text-[#FFF1E8]">
            What would you like to improve?
          </h2>
          <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
            Three common business needs and how practical software solves them.
          </p>
        </RevealGroup>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {needs.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard
                key={item.need}
                className="rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] p-6 sm:p-7 shadow-card flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F2E2D6] dark:bg-[#24141C] border border-[#C87D55]/50 dark:border-[#65404D] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#74243D] dark:text-[#FFF1E8]" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#74243D] dark:text-[#FFF1E8]">
                    {item.need}
                  </h3>

                  <p className="text-sm sm:text-base text-[#2B191F] dark:text-[#D3B9BF] leading-relaxed">
                    {item.solution}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-[#DFCBC5] dark:border-[#65404D]">
                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#74243D] dark:text-[#FFF1E8] hover:underline focus-ring rounded"
                  >
                    <span>{item.serviceName}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  </Link>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
