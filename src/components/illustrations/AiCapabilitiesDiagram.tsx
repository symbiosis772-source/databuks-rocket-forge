import React from "react";
import { BookOpen, Search, MessageSquareText, ArrowRight, RotateCcw } from "lucide-react";
import { useArtworkPlayback } from "@/components/motion/MotionPrimitives";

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
      className="rounded-3xl bg-gradient-to-br from-white via-[#EFF6FF]/60 to-[#EEF2FF]/70 border border-[#E4E4E7] p-5 sm:p-7 space-y-5 text-[#0F172A] shadow-card"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
          Illustrative RAG Workflow
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#2563EB] transition-colors duration-200 focus-ring rounded px-2 py-1"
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
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 ease-out flex flex-col justify-between space-y-3 bg-white ${
                  isCurrent
                    ? "border-[#2563EB] shadow-elevated"
                    : isReached
                      ? "border-[#DBEAFE] shadow-subtle"
                      : "border-[#E4E4E7]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                      isCurrent
                        ? "bg-[#2563EB] border-[#2563EB] text-white"
                        : "bg-[#EFF6FF] border-[#DBEAFE] text-[#2563EB]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold ${
                      isCurrent ? "text-[#2563EB]" : "text-[#475569]"
                    }`}
                  >
                    {node.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">{node.title}</h3>
                  <p className="text-xs sm:text-[13px] text-[#475569] mt-1 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              </div>

              {idx < nodes.length - 1 && (
                <div aria-hidden="true" className="hidden md:flex justify-center text-[#2563EB]">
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
