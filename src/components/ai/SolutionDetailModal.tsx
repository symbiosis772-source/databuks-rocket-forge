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
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (solution) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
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
            "bg-[#146B58] text-white dark:bg-[#F5F2E9] dark:text-[#0B1513] border-transparent",
        };
      case "deterministic":
        return {
          label: "Defined Rules",
          className:
            "bg-[#EDE9DE] text-[#0B1513] dark:bg-[#0E1B18] dark:text-[#F5F2E9] border-[#D7DFD8] dark:border-[#2F4940]",
        };
      case "human":
        return {
          label: "Human Review",
          className:
            "bg-[#146B58]/20 text-[#146B58] dark:bg-[#B3F5DA]/20 dark:text-[#F5F2E9] border-[#146B58] dark:border-[#B3F5DA]/50",
        };
      case "input":
        return {
          label: "Input",
          className:
            "bg-[#F5F2E9] text-[#52605B] dark:bg-[#0B1513] dark:text-[#B1C7BE] border-[#D7DFD8] dark:border-[#2F4940]",
        };
      case "output":
      default:
        return {
          label: "Outcome",
          className:
            "bg-[#146B58]/10 text-[#146B58] dark:bg-[#B3F5DA]/20 dark:text-[#F5F2E9] border-[#146B58]/30 dark:border-[#B3F5DA]/40",
        };
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#0B1513]/70 dark:bg-[#060D0B]/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-3xl max-h-[90vh] bg-[#FFFEFA] dark:bg-[#12221E] rounded-2xl border border-[#D7DFD8] dark:border-[#2F4940] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-start justify-between p-6 sm:p-7 border-b border-[#D7DFD8] dark:border-[#2F4940] bg-[#EDE9DE] dark:bg-[#0E1B18]">
          <div className="space-y-1.5 pr-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#D7DFD8] dark:border-[#2F4940] bg-[#FFFEFA] dark:bg-[#12221E] text-[#146B58] dark:text-[#B3F5DA]">
              {solution.category}
            </div>
            <h2
              id="solution-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9]"
            >
              {solution.name}
            </h2>
            <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
              {solution.shortExplanation}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#52605B] dark:text-[#B1C7BE] hover:text-[#146B58] dark:hover:text-[#F5F2E9] hover:bg-[#FFFEFA] dark:hover:bg-[#12221E] transition-colors focus-ring"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-7 text-[#0B1513] dark:text-[#F5F2E9]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F5F2E9] dark:bg-[#0E1B18] border border-[#D7DFD8] dark:border-[#2F4940] space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA]">
                Who This Is For
              </span>
              <p className="text-sm text-[#0B1513] dark:text-[#F5F2E9] leading-relaxed">
                {solution.whoIsThisFor}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F2E9] dark:bg-[#0E1B18] border border-[#D7DFD8] dark:border-[#2F4940] space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA]">
                Business Problem
              </span>
              <p className="text-sm text-[#0B1513] dark:text-[#F5F2E9] leading-relaxed">
                {solution.problem}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52605B] dark:text-[#B1C7BE]">
                Example Workflow
              </span>
              <span className="text-[11px] text-[#52605B] dark:text-[#B1C7BE]">
                Separates AI steps from rule-based actions & human review
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#F5F2E9] dark:bg-[#0B1513] space-y-3">
              {solution.steps.map((step, idx) => {
                const badge = getStepBadge(step.type);
                return (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#146B58] dark:bg-[#F5F2E9] text-white dark:text-[#0B1513] text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B1513] dark:text-[#F5F2E9]">
                          {step.name}
                        </div>
                        {step.detail && (
                          <div className="text-xs text-[#52605B] dark:text-[#B1C7BE] mt-0.5">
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
            <div className="p-4 rounded-xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#F5F2E9] dark:bg-[#0E1B18] space-y-2">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#F5F2E9]">
                  Required Access
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#52605B] dark:text-[#B1C7BE]">
                {solution.requiredAccess.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#146B58] dark:bg-[#B3F5DA] mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#F5F2E9] dark:bg-[#0E1B18] space-y-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#F5F2E9]">
                  Expected Deliverables
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#52605B] dark:text-[#B1C7BE]">
                {solution.expectedDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA] mt-0.5 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#EDE9DE] dark:bg-[#0E1B18] space-y-1.5">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#F5F2E9]">
                Limitations & Human Review
              </span>
            </div>
            <p className="text-xs text-[#0B1513] dark:text-[#B1C7BE] leading-relaxed">
              {solution.limitationsAndReview}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 border-t border-[#D7DFD8] dark:border-[#2F4940] bg-[#EDE9DE] dark:bg-[#0E1B18] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#52605B] dark:text-[#B1C7BE] text-center sm:text-left">
            Configurable example tailored around your documents, tools and permissions.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={onClose} className="btn-secondary px-4 py-2.5 text-xs">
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
