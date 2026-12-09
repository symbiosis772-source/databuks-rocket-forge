import React from "react";
import { BookOpen, Search, MessageSquareText, ArrowRight, RotateCcw } from "lucide-react";
import { useArtworkPlayback } from "@/components/motion/MotionPrimitives";

/**
 * Forest & Mint AI Workflow Demonstration:
 * Company documents -> Relevant sources -> Answer with references
 * Passes one mint highlight once through steps; all labels remain readable throughout.
 */
export const AiCapabilitiesDiagram: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(3, 700);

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
      className="rounded-2xl bg-[#0B1513] border border-[#2F4940] p-5 sm:p-7 space-y-5 text-[#F5F2E9]"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#2F4940]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B3F5DA]">
          Illustrative RAG Workflow
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 text-xs text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded px-2 py-1"
          aria-label="Replay workflow steps"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:gap-2.5 items-stretch md:items-center">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          const isCurrent = step === idx + 1 && !prefersReducedMotion;
          const isReached = step >= idx + 1 || prefersReducedMotion;

          return (
            <React.Fragment key={node.num}>
              <div
                className={`p-4 sm:p-5 rounded-xl border transition-all duration-300 ease-out flex flex-col justify-between space-y-3 ${isCurrent
                    ? "bg-[#12221E] border-[#B3F5DA]"
                    : isReached
                      ? "bg-[#12221E]/85 border-[#2F4940]"
                      : "bg-[#0E1B18] border-[#2F4940]/70"
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-200 ${isCurrent
                        ? "bg-[#B3F5DA]/15 border-[#B3F5DA]/70 text-[#B3F5DA]"
                        : "bg-[#0B1513] border-[#2F4940] text-[#F5F2E9]"
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold transition-colors duration-200 ${isCurrent ? "text-[#B3F5DA]" : "text-[#B1C7BE]"
                      }`}
                  >
                    {node.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#F5F2E9]">
                    {node.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#B1C7BE] mt-1 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              </div>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex justify-center text-[#B3F5DA]"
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
