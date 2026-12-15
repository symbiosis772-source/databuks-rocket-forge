"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, Pause, ChevronLeft, ChevronRight, Bot } from "lucide-react";
import { useChat } from "@/context/ChatContext";

const HERO_SLIDES = [
  {
    eyebrow: "Global Software, Data & AI Engineering",
    headline: "Engineering dependable platforms, analytics, and applied AI.",
    copy: "DataBuks partners with founders and enterprises worldwide to build high-speed web applications, BI pipelines, and practical automation systems.",
    ctaLabel: "Explore Our Services",
    ctaHref: "/services",
  },
  {
    eyebrow: "Answer Engine Optimization (AEO)",
    headline: "Get discovered and cited inside modern AI answer engines.",
    copy: "Structure entities, schema graphs, and answer-first service authority across ChatGPT, Google AI Overviews, Perplexity, Gemini, and Copilot.",
    ctaLabel: "Learn About AEO",
    ctaHref: "/services/answer-engine-optimization",
  },
  {
    eyebrow: "Verified Production Delivery",
    headline: "Real systems shipped for distribution, biotech, real estate & finance.",
    copy: "Explore 12 documented client implementations with direct builder collaboration and full source-code ownership.",
    ctaLabel: "View Case Studies",
    ctaHref: "/case-studies",
  },
];

export const EnterpriseHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { openChat } = useChat();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [slideIdx, setSlideIdx] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVideoPlaying(false);
      videoRef.current?.pause();
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => null);
      setVideoPlaying(true);
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  const slide = HERO_SLIDES[slideIdx];

  return (
    <section className="relative min-h-[calc(100vh-5rem)] w-full flex items-center overflow-hidden bg-[#0A1F44] text-white">
      {/* Background Video with Poster Fallback */}
      <video
        ref={videoRef}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/stock/hero-poster.webp"
        className="absolute inset-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      >
        <source src="/media/hero-enterprise.webm" type="video/webm" />
        <source src="/media/hero-enterprise.mp4" type="video/mp4" />
      </video>

      {/* Enterprise Navy Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#051126]/95 via-[#0A1F44]/85 to-[#0A1F44]/65"
      />

      {/* Foreground Carousel Content */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIdx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007CC3]/25 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                <span>{slide.eyebrow}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-white">
                {slide.headline}
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                {slide.copy}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link href={slide.ctaHref} className="btn-warm px-7 py-3.5 text-base">
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openChat()}
                  className="btn-outline-light px-6 py-3.5 text-base"
                >
                  <Bot className="w-4 h-4 text-[#38BDF8]" />
                  <span>Ask Databuks AI</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls + Video Pause/Play */}
          <div className="pt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous slide"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus-ring"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.eyebrow}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    aria-label={`Slide ${idx + 1}: ${s.eyebrow}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === slideIdx ? "w-10 bg-[#38BDF8]" : "w-3 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus-ring"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleVideo}
              aria-label={videoPlaying ? "Pause background video" : "Play background video"}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold transition-colors focus-ring"
            >
              {videoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Pause Video</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Play Video</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
