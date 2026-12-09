import React from "react";
import { BookOpen, Search, MessageSquareText, ArrowRight, RotateCcw } from "lucide-react";
import { useArtworkPlayback } from "@/components/motion/MotionPrimitives";

/**
 * Light-First & Cool-Ink AI Workflow Demonstration:
 * Company documents -> Relevant sources -> Answer with references
 * Passes one highlight step-by-step once; all labels remain readable throughout.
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
      className="rounded-2xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] p-5 sm:p-7 space-y-5 text-[#202640] dark:text-[#FAF8F3] shadow-subtle transition-colors duration-200"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#D6DDEA] dark:border-[#313C59]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#3D429D] dark:text-[#C8CBFF]">
          Illustrative RAG Workflow
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 text-xs text-[#505B72] dark:text-[#B8C3DC] hover:text-[#3D429D] dark:hover:text-[#C8CBFF] transition-colors duration-200 focus-ring rounded px-2 py-1"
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
                    ? "bg-[#EBEAFC] dark:bg-[#14182A] border-[#3D429D] dark:border-[#C8CBFF] shadow-subtle"
                    : isReached
                      ? "bg-[#FAF8F3] dark:bg-[#14182A]/75 border-[#D6DDEA] dark:border-[#313C59]"
                      : "bg-[#FAF8F3]/70 dark:bg-[#14182A]/50 border-[#D6DDEA]/80 dark:border-[#313C59]/70"
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-200 ${isCurrent
                        ? "bg-[#3D429D] border-[#3D429D] text-white dark:bg-[#C8CBFF] dark:border-[#C8CBFF] dark:text-[#14182A]"
                        : "bg-[#FFFFFF] dark:bg-[#1E253C] border-[#D6DDEA] dark:border-[#313C59] text-[#3D429D] dark:text-[#C8CBFF]"
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold transition-colors duration-200 ${isCurrent ? "text-[#3D429D] dark:text-[#C8CBFF]" : "text-[#505B72] dark:text-[#B8C3DC]"
                      }`}
                  >
                    {node.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#202640] dark:text-[#FAF8F3]">
                    {node.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#505B72] dark:text-[#B8C3DC] mt-1 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              </div>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex justify-center text-[#3D429D] dark:text-[#C8CBFF]"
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
