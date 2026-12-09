import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users, Code2, GitPullRequest, CheckCircle2 } from "lucide-react";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export const AboutStudioAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const flowNodes = [
    { title: "Direct Client Dialogue", desc: "Consult directly with the builders", icon: Users },
    { title: "Custom Software Design", desc: "Built cleanly around your tasks", icon: Code2 },
    { title: "Milestone Previews", desc: "Review working software step by step", icon: GitPullRequest },
  ];

  return (
    <div className="rounded-2xl border border-[#DFCBC5] dark:border-[#65404D] bg-[#FFFAF6] dark:bg-[#2C1721] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-[#DFCBC5] dark:border-[#65404D]">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6]" />
          <span className="text-xs font-bold text-[#2B191F] dark:text-[#FFF1E8]">
            Direct Studio Collaboration
          </span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F2E2D6] dark:bg-[#24141C] text-[#74243D] dark:text-[#FFF1E8] border border-[#DFCBC5] dark:border-[#65404D]">
          How We Work
        </span>
      </div>

      <div className="bg-[#F2E2D6]/65 dark:bg-[#24141C] rounded-xl p-4 sm:p-5 border border-[#DFCBC5] dark:border-[#65404D] space-y-3">
        {flowNodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.title}
              initial={prefersReducedMotion ? false : { opacity: 0.9, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.35, ease: MOTION_EASE }}
              className="p-3 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] flex items-center justify-between shadow-subtle"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F2E2D6] dark:bg-[#24141C] border border-[#C87D55]/50 dark:border-[#65404D] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#74243D] dark:text-[#FFF1E8]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2B191F] dark:text-[#FFF1E8]">{node.title}</div>
                  <div className="text-[11px] text-[#665057] dark:text-[#D3B9BF]">{node.desc}</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
            </motion.div>
          );
        })}
      </div>

      <p className="text-[11px] text-[#665057] dark:text-[#D3B9BF] text-center">
        No middleman account managers • Full source code ownership handed over at launch.
      </p>
    </div>
  );
};

export default AboutStudioAnimation;
