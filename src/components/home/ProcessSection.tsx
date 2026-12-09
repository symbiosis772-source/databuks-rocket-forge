import React from "react";
import { Clock } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Understand",
      explanation:
        "We discuss your goals, target audience and everyday workflows to focus on what matters most.",
    },
    {
      number: "02",
      title: "Plan",
      explanation:
        "We agree on screens, system connections and clear written milestones before work begins.",
    },
    {
      number: "03",
      title: "Build",
      explanation:
        "We build step by step with staging previews so you review real working software early.",
    },
    {
      number: "04",
      title: "Launch",
      explanation:
        "We test carefully, deploy to your domain, hand over full source code and support your launch.",
    },
  ];

  return (
    <section
      id="process"
      className="bg-[#FBF3EB] dark:bg-[#191214] py-16 md:py-24 border-b border-[#DDC7C1] dark:border-[#50363F] scroll-mt-24 transition-colors duration-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-12 md:mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
            Delivery Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
            Understand → Plan → Build → Launch
          </h2>
          <p className="text-base sm:text-[17px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
            A calm, transparent sequence from your first conversation to launched software.
          </p>
        </RevealGroup>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-10 right-10 h-px bg-[#DDC7C1] dark:bg-[#50363F]"
          />

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3"
            >
              <div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] text-sm font-mono font-bold text-[#70283D] dark:text-[#F0D5C4]">
                  {step.number}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#70283D] dark:text-[#FFF5EE]">
                {step.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#302125] dark:text-[#D1BDBF] leading-relaxed">
                {step.explanation}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-4 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] flex items-start gap-3 max-w-3xl">
          <Clock className="w-5 h-5 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#302125] dark:text-[#D1BDBF] leading-relaxed">
            <strong className="text-[#70283D] dark:text-[#FFF5EE]">Delivery Note:</strong> Exact timing depends on project scope, review turnaround and third-party account approvals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
