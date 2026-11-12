import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users, Code2, GitPullRequest, CheckCircle2 } from "lucide-react";

export const AboutStudioAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const flowNodes = [
    { title: "Direct Client Dialogue", desc: "Consult directly with developers", icon: Users },
    { title: "Custom Architecture", desc: "Tailored schemas & Next.js/Python stacks", icon: Code2 },
    { title: "Milestone Codebase", desc: "Private git repo & staging previews", icon: GitPullRequest },
  ];

  return (
    <div className="rounded-2xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-[#DADADA] dark:border-[#303030]">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
          <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
            Direct Developer Studio Architecture
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] border border-[#DADADA] dark:border-[#303030]">
          Engineering Model
        </span>
      </div>

      <div className="bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] space-y-3">
        {flowNodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.title}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2, duration: 0.4 }}
              className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] flex items-center justify-between shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                    {node.title}
                  </div>
                  <div className="text-[10px] text-[#555555] dark:text-[#B5B5B5]">
                    {node.desc}
                  </div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5] shrink-0" />
            </motion.div>
          );
        })}
      </div>

      <p className="text-[11px] text-[#555555] dark:text-[#B5B5B5] text-center">
        No middleman account managers • 100% full source code ownership handed over at launch.
      </p>
    </div>
  );
};

export default AboutStudioAnimation;
