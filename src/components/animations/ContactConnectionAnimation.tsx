import React from "react";
import { MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3.5">
      <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#DDC7C1] dark:border-[#50363F]">
        <span className="font-bold text-[#70283D] dark:text-[#FFF5EE] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
          <span>Direct Enquiry Flow</span>
        </span>
        <span className="text-[11px] font-medium text-[#705D60] dark:text-[#D1BDBF]">
          Studio Team
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F1E2D6]/65 dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#70283D] dark:bg-[#D6A0AB]" />
            <span className="text-[#302125] dark:text-[#FFF5EE] font-medium">
              Requirement Shared
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#705D60] dark:text-[#D1BDBF]">Step 1</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F1E2D6]/65 dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
            <span className="text-[#302125] dark:text-[#FFF5EE] font-medium">
              Reviewed Directly by Builders
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#70283D] dark:text-[#F0D5C4]">Step 2</span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#705D60] dark:text-[#D1BDBF] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
        <span>Consultations available in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
