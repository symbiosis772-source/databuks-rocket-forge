import React from "react";
import WebsiteDevelopmentAnimation from "@/components/animations/WebsiteDevelopmentAnimation";
import AppSoftwareAnimation from "@/components/animations/AppSoftwareAnimation";
import AutomationWorkflowAnimation from "@/components/animations/AutomationWorkflowAnimation";
import AiRagAssistantAnimation from "@/components/animations/AiRagAssistantAnimation";

interface ServiceExplanatoryVisualProps {
  slug: string;
}

export const ServiceExplanatoryVisual: React.FC<ServiceExplanatoryVisualProps> = ({ slug }) => {
  switch (slug) {
    case "website-development":
      return <WebsiteDevelopmentAnimation />;
    case "app-software-development":
      return <AppSoftwareAnimation />;
    case "business-automation":
      return <AutomationWorkflowAnimation />;
    case "ai-agents":
      return <AiRagAssistantAnimation />;
    default:
      return <WebsiteDevelopmentAnimation />;
  }
};

export default ServiceExplanatoryVisual;
