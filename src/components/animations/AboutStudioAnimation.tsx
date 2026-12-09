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
    <div className="rounded-2xl border border-[#D6DDEA] dark:border-[#313C59] bg-[#FFFFFF] dark:bg-[#1E253C] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-[#D6DDEA] dark:border-[#313C59]">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#3D429D] dark:text-[#C8CBFF]" />
          <span className="text-xs font-bold text-[#202640] dark:text-[#FAF8F3]">
            Direct Studio Collaboration
          </span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#E4EFFA] dark:bg-[#1A2036] text-[#3D429D] dark:text-[#FAF8F3] border border-[#D6DDEA] dark:border-[#313C59]">
          How We Work
        </span>
      </div>

      <div className="bg-[#E4EFFA]/65 dark:bg-[#1A2036] rounded-xl p-4 sm:p-5 border border-[#D6DDEA] dark:border-[#313C59] space-y-3">
        {flowNodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.title}
              initial={prefersReducedMotion ? false : { opacity: 0.9, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.35, ease: MOTION_EASE }}
              className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] flex items-center justify-between shadow-subtle"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E4EFFA] dark:bg-[#1A2036] border border-[#3D429D]/50 dark:border-[#313C59] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#3D429D] dark:text-[#FAF8F3]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#202640] dark:text-[#FAF8F3]">{node.title}</div>
                  <div className="text-[11px] text-[#505B72] dark:text-[#B8C3DC]">{node.desc}</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#3D429D] dark:text-[#C8CBFF] shrink-0" />
            </motion.div>
          );
        })}
      </div>

      <p className="text-[11px] text-[#505B72] dark:text-[#B8C3DC] text-center">
        No middleman account managers • Full source code ownership handed over at launch.
      </p>
    </div>
  );
};

export default AboutStudioAnimation;
