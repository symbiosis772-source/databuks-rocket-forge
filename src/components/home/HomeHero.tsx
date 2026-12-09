import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, RotateCcw } from "lucide-react";
import heroDesktopWebp from "@/assets/hero-instrument.webp";
import heroDesktopJpg from "@/assets/hero-instrument.jpg";
import heroMobileWebp from "@/assets/hero-instrument-mobile.webp";
import heroMobileJpg from "@/assets/hero-instrument-mobile.jpg";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export const HomeHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [eligibleForVideo, setEligibleForVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") {
      setEligibleForVideo(false);
      return;
    }

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(navConn?.saveData);

    if (isDesktop && !saveData) {
      setEligibleForVideo(true);
    } else {
      setEligibleForVideo(false);
    }
  }, [prefersReducedMotion]);

  const handleVideoLoaded = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setVideoReady(true);
    vid.play().catch(() => {
      setVideoFailed(true);
      setVideoReady(false);
    });
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setVideoEnded(false);
    vid.currentTime = 0;
    vid.play().catch(() => {
      setVideoFailed(true);
    });
  };

  return (
    <section className="bg-[#0B1513] text-[#F5F2E9] pt-8 pb-12 md:pt-12 md:pb-16 lg:py-16 border-b border-[#2F4940]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 5 Columns: Verbatim Copy & Immediate Actions */}
          <div className="lg:col-span-5 space-y-5 md:space-y-6 relative z-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: MOTION_EASE }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12221E] border border-[#2F4940] text-[#B3F5DA] text-xs font-semibold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B3F5DA]" aria-hidden="true" />
                <span>Software & AI Studio</span>
              </div>

              <h1 className="font-heading text-[38px] sm:text-[46px] lg:text-[58px] xl:text-[64px] leading-[1.04] tracking-tight text-[#F5F2E9] font-bold">
                Websites, apps and AI that{" "}
                <span className="font-serif italic font-normal text-[#B3F5DA]">
                  work together.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] md:text-[18px] text-[#B1C7BE] leading-[1.6] max-w-lg">
                DataBuks builds websites, custom software and AI workflows for businesses worldwide.
              </p>
            </motion.div>

            {/* Primary & Secondary Actions: Visible and interactive immediately */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 font-semibold bg-[#B3F5DA] hover:bg-[#9CECD0] text-[#0B1513] px-6 py-3.5 text-sm sm:text-base rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1513] whitespace-nowrap group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 shrink-0 btn-arrow-shift" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 font-semibold text-[#F5F2E9] bg-transparent hover:bg-[#B3F5DA]/10 border border-[#2F4940] hover:border-[#B3F5DA] px-6 py-3.5 text-sm sm:text-base rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1513] whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0 text-[#B3F5DA]" aria-hidden="true" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            <p className="pt-1 text-xs sm:text-sm text-[#B1C7BE]">
              Based in Nagpur, India. Working worldwide.
            </p>
          </div>

          {/* Right 7 Columns: Deep Forest & Titanium Studio Media Stage */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: MOTION_EASE }}
            className="lg:col-span-7 w-full"
          >
            <div
              className="relative rounded-2xl overflow-hidden bg-[#0B1513]"
              style={{
                maskImage: "radial-gradient(ellipse 88% 86% at 50% 50%, black 62%, transparent 99%)",
                WebkitMaskImage: "radial-gradient(ellipse 88% 86% at 50% 50%, black 62%, transparent 99%)",
              }}
            >
              {/* High-priority responsive still rendered immediately */}
              <picture>
                <source media="(max-width: 639px)" srcSet={heroMobileWebp} type="image/webp" />
                <source media="(max-width: 639px)" srcSet={heroMobileJpg} type="image/jpeg" />
                <source srcSet={heroDesktopWebp} type="image/webp" />
                <img
                  src={heroDesktopJpg}
                  alt="Three layered frosted glass and brushed titanium optical plates with etched web, document, and tool pathways converging at a soft mint core in a deep forest studio"
                  width="1000"
                  height="800"
                  fetchPriority="high"
                  className="block w-full h-auto aspect-[5/4] object-cover"
                />
              </picture>

              {/* Eligible desktop 4.5s cinematic film (loaded after poster, revealed on first decoded frame, plays once) */}
              {eligibleForVideo && !videoFailed && (
                <video
                  ref={videoRef}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedData={handleVideoLoaded}
                  onEnded={() => setVideoEnded(true)}
                  onError={() => {
                    setVideoFailed(true);
                    setVideoReady(false);
                  }}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out pointer-events-none ${videoReady ? "opacity-100" : "opacity-0"
                    }`}
                  aria-hidden="true"
                >
                  <source src="/media/hero-instrument.webm" type="video/webm" />
                  <source src="/media/hero-instrument.mp4" type="video/mp4" />
                </video>
              )}

              {/* Small accessible replay control after film finishes */}
              {eligibleForVideo && videoReady && videoEnded && !videoFailed && (
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay hero film"
                  title="Replay hero film"
                  className="absolute bottom-3 right-3 z-10 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B1513]/85 hover:bg-[#12221E] text-[#B3F5DA] border border-[#2F4940] hover:border-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
