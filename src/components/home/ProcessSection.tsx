import React from "react";
import { Clock } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Understand",
      explanation:
        "We discuss your goals, customer journey and workflows to focus on what matters.",
    },
    {
      number: "02",
      title: "Plan",
      explanation:
        "We agree on screens, system connections and written milestones before work begins.",
    },
    {
      number: "03",
      title: "Build",
      explanation:
        "We build incrementally with live staging links so you review working software early.",
    },
    {
      number: "04",
      title: "Launch",
      explanation:
        "We test thoroughly, deploy to your domain, hand over full source code and support launch.",
    },
  ];

  return (
    <section
      id="process"
      className="bg-[#F8EDE4] dark:bg-[#1C1117] py-16 md:py-24 border-b border-[#DFCBC5] dark:border-[#65404D] scroll-mt-24 transition-colors duration-200"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] block">
            Delivery Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#2B191F] dark:text-[#FFF1E8]">
            Understand → Plan → Build → Launch
          </h2>
          <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
            A straightforward four-stage workflow from initial scoping to production handover.
          </p>
        </RevealGroup>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {steps.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] shadow-subtle space-y-3"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F8EDE4] dark:bg-[#1C1117] border border-[#DFCBC5] dark:border-[#65404D] text-xs font-mono font-bold text-[#74243D] dark:text-[#EFBAC6]">
                {step.number}
              </span>

              <h3 className="text-lg sm:text-xl font-bold text-[#2B191F] dark:text-[#FFF1E8]">
                {step.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
                {step.explanation}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-4 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] flex items-start gap-3 max-w-3xl">
          <Clock className="w-5 h-5 text-[#74243D] dark:text-[#EFBAC6] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
            <strong className="text-[#2B191F] dark:text-[#FFF1E8]">Delivery Note:</strong> Exact timing depends on project scope, review turnaround and third-party account approvals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
