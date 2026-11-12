import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageSquare, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-subtle space-y-3">
      <div className="flex items-center justify-between text-xs pb-2 border-b border-[#DADADA] dark:border-[#303030]">
        <span className="font-bold text-[#111111] dark:text-[#F5F5F5] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
          <span>Enquiry Routing Pipeline</span>
        </span>
        <span className="text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">
          Direct Developer Review
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-xs">
          <div className="flex items-center gap-2">
            <motion.span
              animate={prefersReducedMotion ? false : { scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 rounded-full bg-[#111111] dark:bg-[#F5F5F5]"
            />
            <span className="text-[#111111] dark:text-[#F5F5F5] font-medium">
              Requirement Submitted
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">Instant</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-xs">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
            <span className="text-[#111111] dark:text-[#F5F5F5] font-medium">
              Technical Review by Engineers
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#111111] dark:text-[#F5F5F5] font-bold">
            &lt; 24h Turnaround
          </span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#555555] dark:text-[#B5B5B5] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5] shrink-0" />
        <span>Direct consultation with developers in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
