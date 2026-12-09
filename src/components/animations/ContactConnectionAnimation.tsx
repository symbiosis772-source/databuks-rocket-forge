import React from "react";
import { MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card space-y-3.5">
      <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#D7DFD8] dark:border-[#2F4940]">
        <span className="font-bold text-[#0B1513] dark:text-[#F5F2E9] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA]" />
          <span>Direct Enquiry Flow</span>
        </span>
        <span className="text-[11px] font-medium text-[#52605B] dark:text-[#B1C7BE]">
          Studio Team
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#EDE9DE]/65 dark:bg-[#0E1B18] border border-[#D7DFD8] dark:border-[#2F4940] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#146B58] dark:bg-[#B3F5DA]" />
            <span className="text-[#0B1513] dark:text-[#F5F2E9] font-medium">
              Requirement Shared
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#52605B] dark:text-[#B1C7BE]">Step 1</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-[#EDE9DE]/65 dark:bg-[#0E1B18] border border-[#D7DFD8] dark:border-[#2F4940] text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA]" />
            <span className="text-[#0B1513] dark:text-[#F5F2E9] font-medium">
              Reviewed Directly by Builders
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#146B58] dark:text-[#F5F2E9]">Step 2</span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#52605B] dark:text-[#B1C7BE] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA] shrink-0" />
        <span>Consultations available in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
