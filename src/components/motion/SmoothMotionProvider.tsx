import React, { createContext, useContext, useEffect } from "react";
import gsap from "gsap";

interface SmoothMotionContextValue {
  scrollToTop: () => void;
  refreshScroll: () => void;
}

const SmoothMotionContext = createContext<SmoothMotionContextValue>({
  scrollToTop: () => window.scrollTo(0, 0),
  refreshScroll: () => {},
});

export const useSmoothMotion = () => useContext(SmoothMotionContext);

export const SmoothMotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const refreshScroll = () => {};

  return (
    <SmoothMotionContext.Provider value={{ scrollToTop, refreshScroll }}>
      {children}
    </SmoothMotionContext.Provider>
  );
};

export function useGsapSectionReveal(
  containerRef: React.RefObject<HTMLElement | null>,
  selector = "[data-gsap-reveal]",
  deps: unknown[] = []
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") return;

    const items = Array.from(el.querySelectorAll<HTMLElement>(selector));
    if (!items.length) return;

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (played) return;
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          played = true;
          io.disconnect();
          gsap.fromTo(
            items,
            { y: 12 },
            {
              y: 0,
              duration: 0.36,
              stagger: 0.04,
              ease: "power2.out",
              clearProps: "transform",
              overwrite: "auto",
            }
          );
        }
      },
      { rootMargin: "0px 0px -20px 0px", threshold: 0.01 }
    );

    io.observe(el);

    return () => {
      io.disconnect();
      gsap.killTweensOf(items);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
