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
      className="bg-[#FAF8F3] dark:bg-[#1E253C] py-16 md:py-24 border-b border-[#D6DDEA] dark:border-[#313C59] scroll-mt-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#3D429D] dark:text-[#C8CBFF] block">
            Delivery Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3]">
            Understand → Plan → Build → Launch
          </h2>
          <p className="text-base sm:text-[17px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
            A straightforward four-stage workflow from initial scoping to production handover.
          </p>
        </RevealGroup>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {steps.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] space-y-3"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#EBEAFC] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] text-xs font-mono font-bold text-[#3D429D] dark:text-[#C8CBFF]">
                {step.number}
              </span>

              <h3 className="text-lg sm:text-xl font-bold text-[#202640] dark:text-[#FAF8F3]">
                {step.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
                {step.explanation}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] flex items-start gap-3 max-w-3xl">
          <Clock className="w-5 h-5 text-[#3D429D] dark:text-[#C8CBFF] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
            <strong className="text-[#202640] dark:text-[#FAF8F3]">Delivery Note:</strong> Exact timing depends on project scope, review turnaround and third-party account approvals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
