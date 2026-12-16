import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  className = "",
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden transition-all duration-300 ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.08), transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
};

export const useArtworkPlayback = (totalSteps: number, stepDelayMs = 700) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  const [step, setStep] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);
  const [isSettled, setIsSettled] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(totalSteps);
      setIsSettled(true);
      return;
    }

    const handleVisibility = () => setIsPaused(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [prefersReducedMotion, totalSteps]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    if (!inView && replayNonce === 0) return;

    setStep(1);
    setIsSettled(false);

    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let s = 2; s <= totalSteps; s++) {
      timers.push(setTimeout(() => setStep(s), (s - 1) * stepDelayMs));
    }
    timers.push(setTimeout(() => setIsSettled(true), totalSteps * stepDelayMs + 250));

    return () => timers.forEach(clearTimeout);
  }, [inView, replayNonce, prefersReducedMotion, isPaused, totalSteps, stepDelayMs]);

  const replay = () => {
    if (prefersReducedMotion) return;
    setStep(0);
    setReplayNonce((n) => n + 1);
  };

  return { containerRef, step, isSettled, isPaused, prefersReducedMotion, replay };
};
