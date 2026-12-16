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
    <div className="rounded-2xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#FFFEFA] dark:bg-[#12221E] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-[#D7DFD8] dark:border-[#2F4940]">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA]" />
          <span className="text-xs font-bold text-[#0B1513] dark:text-[#F5F2E9]">
            Direct Studio Collaboration
          </span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EDE9DE] dark:bg-[#0E1B18] text-[#146B58] dark:text-[#F5F2E9] border border-[#D7DFD8] dark:border-[#2F4940]">
          How We Work
        </span>
      </div>

      <div className="bg-[#EDE9DE]/65 dark:bg-[#0E1B18] rounded-xl p-4 sm:p-5 border border-[#D7DFD8] dark:border-[#2F4940] space-y-3">
        {flowNodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.title}
              initial={prefersReducedMotion ? false : { opacity: 0.9, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.35, ease: MOTION_EASE }}
              className="p-3 rounded-xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] flex items-center justify-between shadow-subtle"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#146B58]/50 dark:border-[#2F4940] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#146B58] dark:text-[#F5F2E9]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0B1513] dark:text-[#F5F2E9]">{node.title}</div>
                  <div className="text-[11px] text-[#52605B] dark:text-[#B1C7BE]">{node.desc}</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA] shrink-0" />
            </motion.div>
          );
        })}
      </div>

      <p className="text-[11px] text-[#52605B] dark:text-[#B1C7BE] text-center">
        No middleman account managers • Full source code ownership handed over at launch.
      </p>
    </div>
  );
};

export default AboutStudioAnimation;
