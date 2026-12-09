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
 * Progressive section reveal:
 * - Content always renders visibly if scripts fail or under prefers-reduced-motion.
 * - Uses smooth ease-out transform & opacity (350-450ms, 12-16px travel).
 */
export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  className = "",
  delay = 0,
  distance = 14,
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
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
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
      animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0.98, y: distance }}
      transition={{ duration: 0.4, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}

/**
 * Card wrapper with restrained 4px lift, border highlight, and
 * optional faint pointer spotlight (desktop fine pointers only, disabled on reduced motion).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  as = "div",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const Component = as;

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden card-hover ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-200 hidden md:block"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(99, 91, 255, 0.08), rgba(98, 221, 235, 0.03) 45%, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

/**
 * Shared artwork playback controller:
 * - Plays sequence once when in viewport
 * - Pauses automatically when offscreen or browser tab is hidden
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

  // Monitor viewport visibility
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

  // Monitor browser tab visibility
  useEffect(() => {
    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Advance sequence when active, visible, and not settled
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

