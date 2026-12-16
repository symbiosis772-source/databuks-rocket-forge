import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import workstationImg from "@/assets/tech-workstation-hero.webp";
import TechNetwork3D from "@/components/motion/TechNetwork3D";
import { Paper } from "@/components/ui/paper";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Annotate } from "@/components/ui/annotate";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Sticker } from "@/components/ui/sticker";
import { Badge } from "@/components/ui/badge";

export const HomeHero: React.FC = () => {
  const { openInquiry } = useInquiry();
  const [noteDone, setNoteDone] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-copy]", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from("[data-hero-card]", {
        y: 28,
        scale: 0.96,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className="px-3 sm:px-6 pt-2 sm:pt-3 pb-6 sm:pb-8">
      <Paper
        ref={heroRef}
        as="section"
        aria-labelledby="hero-title"
        stock="paper"
        tilt={false}
        tape="top"
        tapeKind="washi-dots"
        seed="databuks-hero"
        className="mx-auto max-w-6xl px-5 pt-7 pb-9 sm:px-10 sm:pt-10 sm:pb-12"
      >
        <div className="grid items-center gap-8 lg:gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          {/* Left Copy Column */}
          <div className="min-w-0 space-y-4 sm:space-y-5">
            <div data-hero-copy className="flex flex-wrap items-center gap-2.5">
              <p className="font-type text-[11px] sm:text-xs uppercase tracking-wider text-pencil-text">
                Software &amp; AI Studio • Worldwide
              </p>
              <Badge tone="lemon" size="sm">Nagpur → Global</Badge>
            </div>

            <div data-hero-copy>
              <Lettering
                as="h1"
                id="hero-title"
                size="xl"
                tone="marker"
                wobble={0.3}
                seed="databuks-hero-h1"
                className="text-[2.35rem] sm:text-5xl xl:text-[3.75rem] leading-[1.0]"
              >
                Websites, apps and AI that work together.
              </Lettering>
            </div>

            <p data-hero-copy className="max-w-xl text-base sm:text-lg leading-relaxed text-ink-soft">
              {siteConfig.brand.name} builds{" "}
              <Annotate type="underline" kind="wavy" color="blue" animate delay={300} seed="hero-ul">
                websites, custom software
              </Annotate>{" "}
              and practical{" "}
              <Annotate type="highlight" color="yellow" animate delay={700} seed="hero-hi">
                AI workflows
              </Annotate>{" "}
              for businesses and founders worldwide.
            </p>

            <div data-hero-copy className="pt-1 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => openInquiry("Website Development")}
                seed="hero-cta-primary"
              >
                <span>Discuss Your Project</span>
                <Icon name="arrow-right" />
              </Button>
              <Button asChild size="lg" variant="outline" seed="hero-cta-work">
                <Link to="/portfolio">
                  <Icon name="globe" />
                  <span>Explore Our Work</span>
                </Link>
              </Button>
            </div>

            <p data-hero-copy className="text-sm sm:text-[15px] text-ink-muted">
              Based in{" "}
              <Annotate type="circle" color="red" animate delay={1050} seed="hero-nagpur" className="mx-1 font-bold text-ink">
                Nagpur, India
              </Annotate>
              . Written scope &amp; direct engineering handover.
            </p>
          </div>

          {/* Right Modern Tech Workstation + Three.js 3D Architecture Composition */}
          <div className="min-w-0 mx-auto w-full max-w-md lg:max-w-none lg:relative lg:h-[30.5rem]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:block gap-4 items-center">
              <Polaroid
                data-hero-card
                seed="hero-polaroid"
                tape="top"
                tapeKind="washi-stripes"
                tilt={-1.0}
                className="w-full max-w-[18rem] sm:max-w-none mx-auto lg:w-64 lg:absolute lg:start-0 lg:top-0"
              >
                <PolaroidImage className="aspect-[4/3]">
                  <img
                    src={workstationImg}
                    alt="Modern software engineering workstation with clean code interface"
                    className="object-cover"
                  />
                </PolaroidImage>
                <PolaroidCaption className="text-sm sm:text-base">
                  engineered for real teams
                </PolaroidCaption>
              </Polaroid>

              {/* Interactive Three.js 3D Spatial Systems Card */}
              <Paper
                data-hero-card
                stock="graph"
                rules="graph"
                tilt={0.8}
                fastener="pin"
                seed="hero-3d-mesh"
                className="w-full max-w-[16rem] sm:max-w-none mx-auto lg:w-48 p-3 pt-5 lg:absolute lg:end-1 lg:top-3 z-10"
              >
                <div className="flex items-center justify-between text-[10px] font-type text-pencil-text pb-1">
                  <span>3D SYSTEM MESH</span>
                  <span className="text-ink-you font-bold">LIVE</span>
                </div>
                <div className="h-32 sm:h-36 w-full">
                  <TechNetwork3D variant="hero" />
                </div>
              </Paper>

              <StickyNote
                data-hero-card
                color="yellow"
                fastener="pin"
                done={noteDone}
                onDoneChange={setNoteDone}
                doneLabel="Mark checklist item done"
                seed="hero-todo"
                className="w-full max-w-[15rem] sm:max-w-none mx-auto lg:w-44 min-h-0 lg:absolute lg:end-2 lg:top-[16rem] z-10"
              >
                <StickyNoteTitle className="text-xl">architecture</StickyNoteTitle>
                <StickyNoteContent className="text-base leading-snug">
                  web + app + RAG pipeline synced!
                </StickyNoteContent>
              </StickyNote>

              <IndexCard
                data-hero-card
                seed="hero-playbook"
                fastener="clip"
                flag="sky"
                hole
                className="min-h-0 w-full max-w-[18rem] sm:max-w-none mx-auto lg:w-[16.5rem] lg:absolute lg:start-4 lg:top-[18rem] z-10"
              >
                <IndexCardHeader className="h-10">
                  <IndexCardTitle className="text-lg">Engineering Spec</IndexCardTitle>
                </IndexCardHeader>
                <IndexCardContent className="text-sm sm:text-[15px] leading-6 space-y-0.5">
                  <p>1. Map core workflow</p>
                  <p>2. Connect CRM &amp; AI tools</p>
                  <p>3. Full code handover</p>
                </IndexCardContent>
                <IndexCardFooter className="text-xs">
                  <span className="ll-num font-type">spec no. 001</span>
                </IndexCardFooter>
              </IndexCard>

              <Sticker
                name="laptop-open"
                size={60}
                rotate={10}
                className="hidden lg:block lg:absolute lg:-top-7 lg:-end-3 z-20"
              />
            </div>
          </div>
        </div>
      </Paper>
    </div>
  );
};

export default HomeHero;
