import React from "react";
import { siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <Button
        asChild
        variant="secondary"
        size="lg"
        className="shadow-lift"
        seed="whatsapp-fab"
      >
        <a
          href={siteConfig.brand.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with DataBuks"
        >
          <Icon name="message-circle" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </Button>
    </div>
  );
};

export default WhatsAppButton;
