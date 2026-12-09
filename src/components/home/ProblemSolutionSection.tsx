import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, Workflow, Search } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import ProblemSolutionIllustration from "@/components/illustrations/ProblemSolutionIllustration";

export const ProblemSolutionSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = [
    {
      label: "We need a stronger online presence",
      icon: Globe,
      heading: "A clear website and direct enquiry journey.",
      explanation:
        "Structure your services, capabilities and proof so potential customers immediately understand how you help and can enquire in moments.",
      link: "/services/website-development",
      linkText: "Explore websites & e-commerce",
    },
    {
      label: "Our team repeats too much manual work",
      icon: Workflow,
      heading: "Connected workflows between the tools you use.",
      explanation:
        "Link web forms, CRM records, spreadsheets and team notifications so enquiries and daily updates move reliably without repetitive copy-pasting.",
      link: "/services/business-automation",
      linkText: "Explore automation & integrations",
    },
    {
      label: "Our information is difficult to find",
      icon: Search,
      heading: "Searchable knowledge assistants grounded in your files.",
      explanation:
        "Help staff or customers find accurate answers from approved manuals, product guides and policies—complete with references back to the source document.",
      link: "/ai-solutions",
      linkText: "Explore AI knowledge solutions",
    },
  ];

  const active = items[selectedIndex];

  return (
    <section className="bg-[#F7F9FF] dark:bg-[#080C18] py-16 md:py-24 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
            Problem → Solution
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
            What would you like to improve?
          </h2>
          <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
            Select a common operational bottleneck to see how tailored software addresses it.
          </p>
        </RevealGroup>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Three Accessible Selectable Problem Buttons */}
          <div className="lg:col-span-5 space-y-3" role="group" aria-label="Common business needs">
            {items.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ease-out focus-ring flex items-start gap-4 ${
                    isSelected
                      ? "bg-[#FFFFFF] dark:bg-[#151E33] border-[#5146E5] dark:border-[#635BFF] shadow-card"
                      : "bg-[#EDF1FC]/60 dark:bg-[#10172A] border-[#D9E1F1] dark:border-[#2B3853] hover:border-[#5146E5]/45 dark:hover:border-[#635BFF]/45"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isSelected
                        ? "bg-[#5146E5] text-white dark:bg-[#635BFF]"
                        : "bg-[#FFFFFF] dark:bg-[#151E33] text-[#52617B] dark:text-[#B6C2D9] border border-[#D9E1F1] dark:border-[#2B3853]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm sm:text-base font-bold text-[#15203A] dark:text-[#F4F7FF]">
                      &ldquo;{item.label}&rdquo;
                    </div>
                    {isSelected && (
                      <p className="text-xs sm:text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed pt-1">
                        {item.explanation}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Adjacent Reactive Illustration + Action */}
          <div className="lg:col-span-7 space-y-5">
            <ProblemSolutionIllustration selectedIndex={selectedIndex} />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853]">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#087C8B] dark:text-[#62DDEB]">
                  Recommended Approach
                </div>
                <div className="text-sm sm:text-base font-bold text-[#15203A] dark:text-[#F4F7FF] mt-0.5">
                  {active.heading}
                </div>
              </div>
              <Link
                to={active.link}
                className="btn-primary px-5 py-2.5 text-xs sm:text-sm shrink-0 group"
              >
                <span>{active.linkText}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
