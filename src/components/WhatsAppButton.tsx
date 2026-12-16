import React from "react";
import { siteConfig } from "@/config/siteConfig";
import { MessageSquare } from "lucide-react";

export const WhatsAppButton: React.FC = () => {
  return (
    <aside aria-label="Quick Consultation">
      <a
        href={siteConfig.brand.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 bg-[#0F172A] hover:bg-[#2563EB] text-white border border-[#E4E4E7]/20 rounded-full shadow-elevated transition-all duration-200 hover:-translate-y-0.5 focus-ring"
        aria-label="Chat with DataBuks on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 text-[#DBEAFE]" aria-hidden="true" />
        <span className="text-xs font-semibold hidden sm:inline">WhatsApp</span>
      </a>
    </aside>
  );
};

export default WhatsAppButton;
