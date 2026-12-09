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
      className="bg-[#FFFEFA] dark:bg-[#12221E] py-16 md:py-24 border-b border-[#D7DFD8] dark:border-[#2F4940] scroll-mt-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA] block">
            Delivery Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9]">
            Understand → Plan → Build → Launch
          </h2>
          <p className="text-base sm:text-[17px] text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
            A straightforward four-stage workflow from initial scoping to production handover.
          </p>
        </RevealGroup>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {steps.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-2xl bg-[#F5F2E9] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] space-y-3"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] text-xs font-mono font-bold text-[#146B58] dark:text-[#B3F5DA]">
                {step.number}
              </span>

              <h3 className="text-lg sm:text-xl font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                {step.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                {step.explanation}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-4 rounded-xl bg-[#F5F2E9] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] flex items-start gap-3 max-w-3xl">
          <Clock className="w-5 h-5 text-[#146B58] dark:text-[#B3F5DA] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
            <strong className="text-[#0B1513] dark:text-[#F5F2E9]">Delivery Note:</strong> Exact timing depends on project scope, review turnaround and third-party account approvals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
