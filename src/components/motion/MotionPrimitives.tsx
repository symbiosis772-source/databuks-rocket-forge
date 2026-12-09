import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

/**
 * Gentle section reveal (350-450ms, plays once).
 * Content always remains readable if scripts fail or under prefers-reduced-motion.
 */
export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  className = "",
  delay = 0,
  distance = 12,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !ref.current || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0.96, y: distance }}
      transition={{ duration: 0.4, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface EditorialCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}

/**
 * Clean card wrapper with restrained max 3px hover/focus lift,
 * fine border emphasis, and zero cursor-trail gimmickry.
 */
export const SpotlightCard: React.FC<EditorialCardProps> = ({
  children,
  className = "",
  as = "div",
}) => {
  const Component = as;
  return <Component className={`relative card-hover ${className}`}>{children}</Component>;
};

/**
 * One-time playback controller:
 * - Advances cleanly once when visible in viewport
 * - Pauses when offscreen or browser tab is hidden
 * - Respects prefers-reduced-motion by settling immediately at final step
 */
export function useArtworkPlayback(totalSteps: number, stepIntervalMs: number) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<number>(prefersReducedMotion ? totalSteps : 0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [tabVisible, setTabVisible] = useState<boolean>(
    typeof document !== "undefined" ? document.visibilityState === "visible" : true
  );
  const [playId, setPlayId] = useState<number>(0);

  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(totalSteps);
      return;
    }

    if (isPaused || !isVisible || !tabVisible || step >= totalSteps) {
      return;
    }

    const delay = step === 0 ? 180 : stepIntervalMs;
    const timer = window.setTimeout(() => {
      setStep((s) => Math.min(totalSteps, s + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [step, totalSteps, stepIntervalMs, isPaused, isVisible, tabVisible, prefersReducedMotion, playId]);

  const replay = useCallback(() => {
    if (prefersReducedMotion) return;
    setIsPaused(false);
    setStep(1);
    setPlayId((n) => n + 1);
  }, [prefersReducedMotion]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  return {
    containerRef,
    step: prefersReducedMotion ? totalSteps : step,
    isSettled: prefersReducedMotion || step >= totalSteps,
    isPaused,
    prefersReducedMotion,
    replay,
    togglePause,
  };
}
