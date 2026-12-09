import React from "react";
import { MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3.5">
      <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#D9E1F1] dark:border-[#2B3853]">
        <span className="font-bold text-[#15203A] dark:text-[#F4F7FF] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
          <span>Direct Enquiry Flow</span>
        </span>
        <span className="text-[11px] font-medium text-[#52617B] dark:text-[#B6C2D9]">
          Studio Team
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#EDF1FC]/75 dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#5146E5] dark:bg-[#62DDEB]" />
            <span className="text-[#15203A] dark:text-[#F4F7FF] font-medium">
              Requirement Shared
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#52617B] dark:text-[#B6C2D9]">Step 1</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-[#EDF1FC]/75 dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#087C8B] dark:text-[#62DDEB]" />
            <span className="text-[#15203A] dark:text-[#F4F7FF] font-medium">
              Reviewed Directly by Builders
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#5146E5] dark:text-[#62DDEB]">Step 2</span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#52617B] dark:text-[#B6C2D9] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#087C8B] dark:text-[#62DDEB] shrink-0" />
        <span>Consultations available in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
