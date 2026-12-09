import React from "react";
import { MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] shadow-card space-y-3.5">
      <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#DFCBC5] dark:border-[#65404D]">
        <span className="font-bold text-[#74243D] dark:text-[#FFF1E8] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6]" />
          <span>Direct Enquiry Flow</span>
        </span>
        <span className="text-[11px] font-medium text-[#665057] dark:text-[#D3B9BF]">
          Studio Team
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F2E2D6]/65 dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#74243D] dark:bg-[#EFBAC6]" />
            <span className="text-[#2B191F] dark:text-[#FFF1E8] font-medium">
              Requirement Shared
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#665057] dark:text-[#D3B9BF]">Step 1</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F2E2D6]/65 dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6]" />
            <span className="text-[#2B191F] dark:text-[#FFF1E8] font-medium">
              Reviewed Directly by Builders
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#74243D] dark:text-[#FFF1E8]">Step 2</span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#665057] dark:text-[#D3B9BF] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
        <span>Consultations available in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
