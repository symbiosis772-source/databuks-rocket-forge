import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import imgWebsites from "@/assets/services/service-websites.webp";
import imgApps from "@/assets/services/service-apps.webp";
import imgAutomation from "@/assets/services/service-automation.webp";
import imgAi from "@/assets/services/service-ai.webp";

interface IllustrationProps {
  compact?: boolean;
  appViewMode?: "portal" | "dashboard";
}

interface StudioVisualStageProps {
  src: string;
  alt: string;
  compact?: boolean;
  overlayMode?: "portal" | "dashboard";
}

const StudioVisualStage: React.FC<StudioVisualStageProps> = ({
  src,
  alt,
  compact = false,
  overlayMode,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: MOTION_EASE }}
      className={`relative w-full rounded-2xl bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] overflow-hidden ${
        compact ? "h-44" : "aspect-[5/4]"
      }`}
    >
      <img
        src={src}
        alt={alt}
        width="1000"
        height="800"
        loading="lazy"
        className={`w-full h-full object-cover object-center transition-transform duration-500 ${
          overlayMode === "dashboard" ? "scale-[1.03]" : "scale-100"
        }`}
      />

      {!prefersReducedMotion && !compact && (
        <motion.div
          initial={{ x: "-115%", opacity: 0 }}
          whileInView={{ x: "130%", opacity: [0, 0.22, 0] }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#B3F5DA]/20 to-transparent"
        />
      )}
    </motion.div>
  );
};

/**
 * 1. Website Development:
 * Studio visual showcasing synchronized responsive desktop and docked smartphone website layouts.
 */
export const WebsiteServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <StudioVisualStage
      src={imgWebsites}
      alt="Studio monitor and docked smartphone displaying synchronized responsive website layouts in a deep forest workspace"
      compact={compact}
    />
  );
};

/**
 * 2. Apps & Custom Software:
 * Studio visual showing custom portal and operational dashboard screens synchronized across monitor and tablet.
 */
export const AppServiceIllustration: React.FC<IllustrationProps> = ({
  compact = false,
  appViewMode = "portal",
}) => {
  return (
    <StudioVisualStage
      src={imgApps}
      alt="Studio display and tablet synchronized with custom operational dashboard panels and sidebar navigation"
      compact={compact}
      overlayMode={appViewMode}
    />
  );
};

/**
 * 3. Automation & Integrations:
 * Wide studio display and laptop illustrating connected system automation workflow nodes.
 */
export const AutomationServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <StudioVisualStage
      src={imgAutomation}
      alt="Ultrawide studio display and laptop showing connected workflow automation nodes in mint and cream tones"
      compact={compact}
    />
  );
};

/**
 * 4. AI Agents & RAG Systems:
 * Studio workstation displaying stacked knowledge documents linked smoothly to grounded output and query tools.
 */
export const AiServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <StudioVisualStage
      src={imgAi}
      alt="Studio workstation displaying knowledge documents linked to grounded RAG retrieval cards and companion query code"
      compact={compact}
    />
  );
};
