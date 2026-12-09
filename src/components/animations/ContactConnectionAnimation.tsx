import React from "react";
import { MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] shadow-card space-y-3.5">
      <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#D6DDEA] dark:border-[#313C59]">
        <span className="font-bold text-[#202640] dark:text-[#FAF8F3] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#3D429D] dark:text-[#C8CBFF]" />
          <span>Direct Enquiry Flow</span>
        </span>
        <span className="text-[11px] font-medium text-[#505B72] dark:text-[#B8C3DC]">
          Studio Team
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#E4EFFA]/65 dark:bg-[#1A2036] border border-[#D6DDEA] dark:border-[#313C59] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
            <span className="text-[#202640] dark:text-[#FAF8F3] font-medium">
              Requirement Shared
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#505B72] dark:text-[#B8C3DC]">Step 1</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-[#E4EFFA]/65 dark:bg-[#1A2036] border border-[#D6DDEA] dark:border-[#313C59] text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#3D429D] dark:text-[#C8CBFF]" />
            <span className="text-[#202640] dark:text-[#FAF8F3] font-medium">
              Reviewed Directly by Builders
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#3D429D] dark:text-[#FAF8F3]">Step 2</span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#505B72] dark:text-[#B8C3DC] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#3D429D] dark:text-[#C8CBFF] shrink-0" />
        <span>Consultations available in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
