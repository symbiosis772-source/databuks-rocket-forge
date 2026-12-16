import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Globe, Layers, Workflow, Bot, CheckCircle2, MapPin } from "lucide-react";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { AmbientSilkCanvas } from "@/components/home/AmbientSilkCanvas";
import { useInquiry } from "@/context/InquiryContext";

export const HomeHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { openInquiry } = useInquiry();
  const tiltRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !tiltRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAFAFC] via-[#EFF6FF]/65 to-[#FAFAFC] border-b border-[#E4E4E7] pt-10 pb-16 md:pt-16 md:pb-24">
      {/* Looping Ambient Light Video */}
      <video
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55"
      >
        <source src="/media/hero-ambient-light.webm" type="video/webm" />
        <source src="/media/hero-ambient-light.mp4" type="video/mp4" />
      </video>

      {/* Generative 60fps Frosted Silk & Particle Layer */}
      <AmbientSilkCanvas />

      {/* Soft Pearl Radial Diffusion Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_25%_30%,rgba(255,255,255,0.75),transparent_70%)]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#E4E4E7] shadow-subtle text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>SOFTWARE &amp; AI STUDIO</span>
              </div>

              <h1 className="font-heading text-[40px] sm:text-[50px] lg:text-[60px] leading-[1.06] tracking-tight text-[#0F172A] font-extrabold">
                Websites, apps and AI that{" "}
                <span className="font-serif italic font-normal text-[#2563EB] underline decoration-[#2563EB]/35 decoration-2 underline-offset-4">
                  work together.
                </span>
              </h1>

              <p className="text-base sm:text-[18px] text-[#475569] leading-[1.65] max-w-xl">
                DataBuks builds websites, custom software and AI workflows for businesses worldwide.
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: MOTION_EASE }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => openInquiry("Web Platforms")}
                className="btn-primary px-7 py-3.5 text-sm sm:text-base group hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
              </button>

              <Link
                to="/portfolio"
                className="btn-secondary px-6 py-3.5 text-sm sm:text-base"
              >
                <span>Explore Our Work</span>
              </Link>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>Based in Nagpur, India. Working worldwide.</span>
            </motion.p>
          </div>

          {/* Right Focal Point: Floating Glassmorphic Workspace Showcase with Subtle 3D Tilt */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE }}
            className="lg:col-span-6 w-full"
            style={{ perspective: "1200px" }}
          >
            <div
              ref={tiltRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="relative rounded-3xl bg-white/80 backdrop-blur-xl border border-white shadow-elevated p-5 sm:p-7 space-y-5"
            >
              {/* Subtle Lavender-Blue Ambient Highlight Inside Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-52 h-52 rounded-full bg-gradient-to-br from-[#EFF6FF] to-[#EEF2FF] opacity-80 blur-2xl"
              />

              {/* Glassmorphic Header Chrome */}
              <div className="relative flex items-center justify-between pb-3.5 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                  <span className="ml-2 text-xs font-semibold text-[#0F172A]">
                    Studio Architecture
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-[11px] font-semibold">
                  Concept preview
                </span>
              </div>

              {/* Connected Layer Cards */}
              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-[#FAFAFC] border border-[#E4E4E7] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475569]">01 Web &amp; Storefronts</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">Public Web Experience</div>
                  <div className="space-y-1.5 pt-1">
                    <div className="h-2 w-5/6 rounded-full bg-[#E2E8F0]" />
                    <div className="h-2 w-2/3 rounded-full bg-[#DBEAFE]" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFAFC] border border-[#E4E4E7] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475569]">02 Portals &amp; ERP</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">Operations Dashboard</div>
                  <div className="space-y-1.5 pt-1">
                    <div className="h-2 w-4/5 rounded-full bg-[#2563EB]/25" />
                    <div className="h-2 w-1/2 rounded-full bg-[#E2E8F0]" />
                  </div>
                </div>
              </div>

              {/* Workflow & AI Strip */}
              <div className="relative p-4 rounded-2xl bg-gradient-to-r from-[#EFF6FF] to-[#EEF2FF] border border-[#DBEAFE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Workflow className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">
                      Connected Enquiry &amp; RAG Pipeline
                    </div>
                    <div className="text-[11px] text-[#475569]">
                      Approved sources → Workflow action → Team handover
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DBEAFE] text-[11px] font-semibold text-[#2563EB] self-start sm:self-center">
                  <Bot className="w-3.5 h-3.5" />
                  <span>Verified Scope</span>
                </div>
              </div>

              {/* Bottom Status Footnote */}
              <div className="relative flex items-center justify-between text-xs text-[#475569] pt-1">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  Full source code &amp; deployment ownership
                </span>
                <span className="font-mono text-[11px] text-[#475569]">v1 · Light UI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
