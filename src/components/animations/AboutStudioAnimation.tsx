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
    <div className="rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] bg-[#FFFCF8] dark:bg-[#2D2025] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-[#DDC7C1] dark:border-[#50363F]">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB]" />
          <span className="text-xs font-bold text-[#302125] dark:text-[#FFF5EE]">
            Direct Studio Collaboration
          </span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] border border-[#DDC7C1] dark:border-[#50363F]">
          How We Work
        </span>
      </div>

      <div className="bg-[#F1E2D6]/65 dark:bg-[#24191D] rounded-xl p-4 sm:p-5 border border-[#DDC7C1] dark:border-[#50363F] space-y-3">
        {flowNodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.title}
              initial={prefersReducedMotion ? false : { opacity: 0.9, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.35, ease: MOTION_EASE }}
              className="p-3 rounded-xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] flex items-center justify-between shadow-subtle"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#70283D] dark:text-[#F0D5C4]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#302125] dark:text-[#FFF5EE]">{node.title}</div>
                  <div className="text-[11px] text-[#705D60] dark:text-[#D1BDBF]">{node.desc}</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
            </motion.div>
          );
        })}
      </div>

      <p className="text-[11px] text-[#705D60] dark:text-[#D1BDBF] text-center">
        No middleman account managers • Full source code ownership handed over at launch.
      </p>
    </div>
  );
};

export default AboutStudioAnimation;
