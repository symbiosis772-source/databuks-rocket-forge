import React from "react";
import { MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactConnectionAnimation: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] shadow-card space-y-3.5">
      <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#E4E4E7]">
        <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Direct Enquiry Flow</span>
        </span>
        <span className="text-[11px] font-medium text-[#475569]">
          Studio Team
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#EFF6FF]/65 border border-[#E4E4E7] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="text-[#0F172A] font-medium">
              Requirement Shared
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#475569]">Step 1</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-[#EFF6FF]/65 border border-[#E4E4E7] text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="text-[#0F172A] font-medium">
              Reviewed Directly by Builders
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#2563EB]">Step 2</span>
        </div>
      </div>

      <div className="pt-1 text-[11px] text-[#475569] flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
        <span>Consultations available in English and Hindi.</span>
      </div>
    </div>
  );
};

export default ContactConnectionAnimation;
