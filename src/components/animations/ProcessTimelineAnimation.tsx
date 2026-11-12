import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, GitCommit, CheckCircle2, ShieldCheck, Rocket, RotateCcw } from "lucide-react";

export const ProcessTimelineAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [activeStage, setActiveStage] = useState(prefersReducedMotion ? 4 : 1);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveStage(4);
      return;
    }
    setActiveStage(1);
    const t2 = setTimeout(() => setActiveStage(2), 1100);
    const t3 = setTimeout(() => setActiveStage(3), 2300);
    const t4 = setTimeout(() => setActiveStage(4), 3600);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [cycle, prefersReducedMotion]);

  const stages = [
    {
      num: "01",
      title: "Discovery & Scope",
      sub: "Map requirements, inputs & APIs",
      icon: Code2,
    },
    {
      num: "02",
      title: "Architecture & Spec",
      sub: "Database schemas & UI mockups",
      icon: GitCommit,
    },
    {
      num: "03",
      title: "Sprint Build",
      sub: "Interactive staging previews",
      icon: ShieldCheck,
    },
    {
      num: "04",
      title: "Launch & Handover",
      sub: "100% source code & DNS setup",
      icon: Rocket,
    },
  ];

  return (
    <div className="rounded-2xl lg:rounded-3xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-5 sm:p-6 shadow-card transition-colors duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-[#DADADA] dark:border-[#303030] gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#111111] dark:bg-[#F5F5F5] animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#111111] dark:text-[#F5F5F5]">
            Engineering Pipeline Flow
          </span>
        </div>
        <button
          type="button"
          onClick={() => setCycle((c) => c + 1)}
          className="p-1.5 rounded-lg border border-[#DADADA] dark:border-[#303030] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 focus-ring"
          title="Replay delivery flow"
          aria-label="Replay delivery flow"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      </div>

      {/* Main Animated Stages Display */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] space-y-4"
      >
        {/* Animated Progress Bar */}
        <div className="relative h-1.5 w-full bg-[#EAEAEA] dark:bg-[#222222] rounded-full overflow-hidden">
          <motion.div
            initial={prefersReducedMotion ? false : { width: "25%" }}
            animate={{ width: `${(activeStage / 4) * 100}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full bg-[#111111] dark:bg-[#F5F5F5]"
          />
        </div>

        {/* 4 Interactive Stages Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stages.map((st, i) => {
            const isPassed = activeStage >= i + 1;
            const isCurrent = activeStage === i + 1;
            const Icon = st.icon;

            return (
              <motion.div
                key={st.num}
                animate={{
                  scale: isCurrent ? 1.02 : 1,
                  borderColor: isPassed ? "currentColor" : undefined,
                }}
                className={`p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5] shadow-xs"
                    : isPassed
                    ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
                    : "bg-[#FAFAFA] dark:bg-[#111111] border-[#DADADA] dark:border-[#303030] opacity-50"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono pb-1 border-b border-[#DADADA] dark:border-[#303030]">
                  <span className="flex items-center gap-1.5 text-[#555555] dark:text-[#B5B5B5]">
                    <Icon className="w-3 h-3" />
                    <span>Stage {st.num}</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[9px] ${
                      isCurrent
                        ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] font-bold"
                        : isPassed
                        ? "text-[#111111] dark:text-[#F5F5F5]"
                        : "text-[#888888]"
                    }`}
                  >
                    {isCurrent ? "Active" : isPassed ? "✓ Complete" : "Scheduled"}
                  </span>
                </div>
                <div className="pt-1.5 space-y-0.5">
                  <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                    {st.title}
                  </div>
                  <div className="text-[10px] text-[#555555] dark:text-[#B5B5B5]">
                    {st.sub}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Milestone State Indicator */}
        <div className="pt-2 border-t border-[#DADADA] dark:border-[#303030] flex items-center justify-between text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
            <span>Structured weekly sprint demos on private staging server</span>
          </span>
          <span className="hidden sm:inline text-[#111111] dark:text-[#F5F5F5] font-semibold">
            Zero surprise overhead
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProcessTimelineAnimation;
