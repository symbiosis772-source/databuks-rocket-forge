import React from "react";
import {
  WebsiteServiceIllustration,
  AppServiceIllustration,
  AutomationServiceIllustration,
  AiServiceIllustration,
} from "@/components/illustrations/ServiceIllustrations";

interface ServiceExplanatoryVisualProps {
  slug: string;
}

export const ServiceExplanatoryVisual: React.FC<ServiceExplanatoryVisualProps> = ({ slug }) => {
  const details: Record<
    string,
    {
      label: string;
      caption: string;
      steps: string[];
      renderIllustration: () => React.ReactNode;
    }
  > = {
    "website-development": {
      label: "Illustrative website structure",
      caption:
        "Clear navigation, responsive pages across desktop and mobile, and direct enquiry paths.",
      steps: [
        "Clear offer & service overview",
        "Responsive desktop and mobile layouts",
        "Direct contact and WhatsApp actions",
      ],
      renderIllustration: () => <WebsiteServiceIllustration />,
    },
    "app-software-development": {
      label: "Illustrative application structure",
      caption:
        "Customer-facing portals and internal dashboards tailored to your team's daily tasks.",
      steps: [
        "Role-based access & navigation",
        "Dedicated views for daily operations",
        "Consistent sync across web and mobile",
      ],
      renderIllustration: () => <AppServiceIllustration />,
    },
    "business-automation": {
      label: "Illustrative automation flow",
      caption:
        "Connect forms, spreadsheets, CRMs and team notifications so updates happen without manual repetition.",
      steps: [
        "Event received from web form or tool",
        "Details checked and formatted cleanly",
        "Target systems updated and team notified",
      ],
      renderIllustration: () => <AutomationServiceIllustration />,
    },
    "ai-agents": {
      label: "Illustrative AI workflow",
      caption:
        "Assistants grounded in approved company materials with clear boundaries and direct handover to your team.",
      steps: [
        "Question matched against approved docs",
        "Answer drafted with source references",
        "Escalation to staff when human review is needed",
      ],
      renderIllustration: () => <AiServiceIllustration />,
    },
  };

  const active = details[slug] || details["website-development"];

  return (
    <div className="rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] bg-[#FFFCF8] dark:bg-[#2D2025] p-5 sm:p-7 shadow-card space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#DDC7C1] dark:border-[#50363F]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB]">
          {active.label}
        </span>
        <span className="text-xs text-[#705D60] dark:text-[#D1BDBF]">
          Concept preview
        </span>
      </div>

      {active.renderIllustration()}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {active.steps.map((stepText, idx) => (
          <div
            key={stepText}
            className="p-3.5 rounded-xl bg-[#FBF3EB] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] flex items-center gap-3 text-xs sm:text-sm font-medium text-[#302125] dark:text-[#FFF5EE]"
          >
            <span className="w-6 h-6 rounded-lg bg-[#70283D]/10 dark:bg-[#D6A0AB]/20 text-[#70283D] dark:text-[#F0D5C4] font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <span>{stepText}</span>
          </div>
        ))}
      </div>

      <p className="text-xs sm:text-sm text-[#705D60] dark:text-[#D1BDBF]">
        {active.caption}
      </p>
    </div>
  );
};

export default ServiceExplanatoryVisual;
