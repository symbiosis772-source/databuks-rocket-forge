import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { X, ArrowRight, CheckCircle2, ShieldAlert, Database, Cpu } from "lucide-react";
import { AiSolution, SolutionStep } from "@/data/aiSolutionsData";

interface SolutionDetailModalProps {
  solution: AiSolution | null;
  onClose: () => void;
}

export const SolutionDetailModal: React.FC<SolutionDetailModalProps> = ({ solution, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (solution) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [solution, onClose]);

  if (!solution) return null;

  const getStepBadge = (type: SolutionStep["type"]) => {
    switch (type) {
      case "ai":
        return {
          label: "AI Assisted",
          className:
            "bg-[#5146E5] text-white dark:bg-[#635BFF] border-transparent",
        };
      case "deterministic":
        return {
          label: "Defined Rules",
          className:
            "bg-[#EDF1FC] text-[#15203A] dark:bg-[#10172A] dark:text-[#F4F7FF] border-[#D9E1F1] dark:border-[#2B3853]",
        };
      case "human":
        return {
          label: "Human Review",
          className:
            "bg-[#087C8B]/10 text-[#087C8B] dark:bg-[#62DDEB]/15 dark:text-[#62DDEB] border-[#087C8B]/30 dark:border-[#62DDEB]/35",
        };
      case "input":
        return {
          label: "Input",
          className:
            "bg-[#F7F9FF] text-[#52617B] dark:bg-[#10172A] dark:text-[#B6C2D9] border-[#D9E1F1] dark:border-[#2B3853]",
        };
      case "output":
      default:
        return {
          label: "Outcome",
          className:
            "bg-[#5146E5]/10 text-[#5146E5] dark:bg-[#635BFF]/20 dark:text-[#A5B4FC] border-[#5146E5]/25 dark:border-[#635BFF]/40",
        };
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#080C18]/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-3xl max-h-[90vh] bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl border border-[#D9E1F1] dark:border-[#2B3853] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between p-6 sm:p-7 border-b border-[#D9E1F1] dark:border-[#2B3853] bg-[#EDF1FC] dark:bg-[#10172A]">
          <div className="space-y-1.5 pr-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#D9E1F1] dark:border-[#2B3853] bg-[#FFFFFF] dark:bg-[#151E33] text-[#5146E5] dark:text-[#62DDEB]">
              {solution.category}
            </div>
            <h2
              id="solution-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]"
            >
              {solution.name}
            </h2>
            <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
              {solution.shortExplanation}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#52617B] dark:text-[#B6C2D9] hover:text-[#15203A] dark:hover:text-[#F4F7FF] hover:bg-[#FFFFFF] dark:hover:bg-[#151E33] transition-colors focus-ring"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-7 text-[#15203A] dark:text-[#F4F7FF]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F7F9FF] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB]">
                Who This Is For
              </span>
              <p className="text-sm text-[#15203A] dark:text-[#F4F7FF] leading-relaxed">
                {solution.whoIsThisFor}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F9FF] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB]">
                Business Problem
              </span>
              <p className="text-sm text-[#15203A] dark:text-[#F4F7FF] leading-relaxed">
                {solution.problem}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52617B] dark:text-[#B6C2D9]">
                Example Workflow
              </span>
              <span className="text-[11px] text-[#52617B] dark:text-[#B6C2D9]">
                Separates AI steps from rule-based actions & human review
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#F7F9FF] dark:bg-[#080C18] space-y-3">
              {solution.steps.map((step, idx) => {
                const badge = getStepBadge(step.type);
                return (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#5146E5] dark:bg-[#635BFF] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#15203A] dark:text-[#F4F7FF]">
                          {step.name}
                        </div>
                        {step.detail && (
                          <div className="text-xs text-[#52617B] dark:text-[#B6C2D9] mt-0.5">
                            {step.detail}
                          </div>
                        )}
                      </div>
                    </div>
                    <span
                      className={`self-start sm:self-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase border shrink-0 ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#F7F9FF] dark:bg-[#10172A] space-y-2">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
                  Required Access
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#52617B] dark:text-[#B6C2D9]">
                {solution.requiredAccess.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5146E5] dark:bg-[#62DDEB] mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#F7F9FF] dark:bg-[#10172A] space-y-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#5146E5] dark:text-[#62DDEB]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
                  Expected Deliverables
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#52617B] dark:text-[#B6C2D9]">
                {solution.expectedDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#087C8B] dark:text-[#62DDEB] mt-0.5 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#EDF1FC] dark:bg-[#10172A] space-y-1.5">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#5146E5] dark:text-[#62DDEB]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
                Limitations & Human Review
              </span>
            </div>
            <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
              {solution.limitationsAndReview}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 border-t border-[#D9E1F1] dark:border-[#2B3853] bg-[#EDF1FC] dark:bg-[#10172A] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#52617B] dark:text-[#B6C2D9] text-center sm:text-left">
            Configurable example tailored around your documents, tools and permissions.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary px-4 py-2.5 text-xs"
            >
              Close
            </button>
            <Link
              to={`/contact?solution=${solution.slug}`}
              onClick={onClose}
              className="flex-1 sm:flex-initial btn-primary px-5 py-2.5 text-xs group"
            >
              <span>Enquire About This Solution</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionDetailModal;
