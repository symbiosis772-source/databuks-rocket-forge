import React from "react";
import { Clock } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Understand",
      explanation:
        "We learn how your business works, who will use the software, and what outcome matters most.",
    },
    {
      number: "02",
      title: "Define",
      explanation:
        "We map out the screens, integrations and milestone schedule in a clear written proposal.",
    },
    {
      number: "03",
      title: "Build",
      explanation:
        "We develop in steady milestones with staging previews so you review real working software early.",
    },
    {
      number: "04",
      title: "Launch",
      explanation:
        "We test thoroughly, launch on your domain, hand over your code, and support what comes next.",
    },
  ];

  return (
    <section
      id="process"
      className="bg-[#F7F9FF] dark:bg-[#080C18] py-16 md:py-24 border-b border-[#D9E1F1] dark:border-[#2B3853] scroll-mt-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-12 md:mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
            Delivery Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
            Understand → Define → Build → Launch
          </h2>
          <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
            A calm, predictable path from initial conversation to working software.
          </p>
        </RevealGroup>

        {/* Restrained 4-Stage Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Desktop subtle horizontal connector behind steps */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-[#D9E1F1] dark:bg-[#2B3853]"
          />

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-sm font-mono font-bold text-[#5146E5] dark:text-[#62DDEB]">
                  {step.number}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#15203A] dark:text-[#F4F7FF]">
                {step.title}
              </h3>

              <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                {step.explanation}
              </p>
            </div>
          ))}
        </div>

        {/* Realistic Timing Note */}
        <div className="mt-10 p-4 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] flex items-start gap-3 max-w-3xl">
          <Clock className="w-5 h-5 text-[#5146E5] dark:text-[#62DDEB] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
            <strong className="text-[#15203A] dark:text-[#F4F7FF]">Delivery Note:</strong> Exact timelines depend on project scope, feedback speed, and external account approvals such as payment gateways or messaging APIs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
