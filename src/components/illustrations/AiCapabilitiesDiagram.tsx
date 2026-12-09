import React from "react";
import { BookOpen, Search, MessageSquareText, ArrowRight, RotateCcw } from "lucide-react";
import { useArtworkPlayback } from "@/components/motion/MotionPrimitives";

/**
 * High-contrast Cream-on-Deep-Wine AI Workflow Demonstration
 * Flow: Company documents -> Relevant sources -> Answer with references
 * Highlights each step once on view; all labels stay readable at all times.
 */
export const AiCapabilitiesDiagram: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(3, 750);

  const nodes = [
    {
      num: "01",
      title: "Company documents",
      detail: "Approved guides, catalogues, PDFs and internal policy docs",
      icon: BookOpen,
    },
    {
      num: "02",
      title: "Relevant sources",
      detail: "Matching sections retrieved inside agreed access boundaries",
      icon: Search,
    },
    {
      num: "03",
      title: "Answer with references",
      detail: "Clear response citing exact source files with team handover",
      icon: MessageSquareText,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="rounded-2xl bg-[#2C101A] border border-[#65404D] p-5 sm:p-7 space-y-5"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#65404D]/80">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#EFBAC6]">
          Illustrative RAG Workflow
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 text-xs text-[#D3B9BF] hover:text-[#FFF1E8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFBAC6] rounded px-2 py-1"
          aria-label="Replay workflow steps"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:gap-3 items-stretch md:items-center">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          const isCurrent = step === idx + 1 && !prefersReducedMotion;
          const isReached = step >= idx + 1 || prefersReducedMotion;

          return (
            <React.Fragment key={node.num}>
              <div
                className={`p-4 sm:p-5 rounded-xl border transition-all duration-300 ease-out flex flex-col justify-between space-y-3 ${
                  isCurrent
                    ? "bg-[#431626] border-[#EFBAC6] shadow-[0_0_0_1px_rgba(239,186,198,0.28)]"
                    : isReached
                    ? "bg-[#37101E] border-[#65404D]"
                    : "bg-[#2C101A] border-[#65404D]/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                      isCurrent
                        ? "bg-[#EFBAC6]/15 border-[#EFBAC6]/60 text-[#FFF1E8]"
                        : "bg-[#FFF1E8]/10 border-[#65404D] text-[#FFF1E8]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold transition-colors duration-200 ${
                      isCurrent ? "text-[#C87D55]" : "text-[#EFBAC6]/80"
                    }`}
                  >
                    {node.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#FFF1E8]">
                    {node.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#D3B9BF] mt-1 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              </div>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex justify-center text-[#EFBAC6]"
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default AiCapabilitiesDiagram;
