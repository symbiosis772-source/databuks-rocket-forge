import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { Paper } from "@/components/ui/paper";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Annotate } from "@/components/ui/annotate";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Mascot } from "@/components/ui/mascot";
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
        y: 12,
        duration: 0.38,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from("[data-hero-card]", {
        y: 14,
        duration: 0.42,
        stagger: 0.06,
        delay: 0.05,
        ease: "power2.out",
        clearProps: "transform",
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
        tape="both"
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
              <Annotate type="underline" kind="wavy" color="blue" animate delay={250} seed="hero-ul">
                websites, custom software
              </Annotate>{" "}
              and practical{" "}
              <Annotate type="highlight" color="yellow" animate delay={550} seed="hero-hi">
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
              <Annotate type="circle" color="red" animate delay={850} seed="hero-nagpur" className="mx-1 font-bold text-ink">
                Nagpur, India
              </Annotate>
              . Written scope &amp; direct engineering handover.
            </p>
          </div>

          {/* Right Hand-Drawn Looseleaf Paper Collage */}
          <div className="min-w-0 mx-auto w-full max-w-md lg:max-w-none lg:relative lg:h-[30.5rem]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:block gap-4 items-center">
              <Polaroid
                data-hero-card
                seed="hero-polaroid"
                tape="top"
                tapeKind="washi-stripes"
                tilt={-1.0}
                className="w-full max-w-[16rem] sm:max-w-none mx-auto lg:w-60 lg:absolute lg:start-0 lg:top-0"
              >
                <PolaroidImage
                  scene="hills"
                  date="2026"
                  label="Hand-drawn landscape sketch for global software studio"
                  seed="hero-hills"
                />
                <PolaroidCaption className="text-sm sm:text-base">
                  built for real teams
                </PolaroidCaption>
              </Polaroid>

              <StickyNote
                data-hero-card
                color="yellow"
                fastener="pin"
                done={noteDone}
                onDoneChange={setNoteDone}
                doneLabel="Mark checklist item done"
                seed="hero-todo"
                className="w-full max-w-[14.5rem] sm:max-w-none mx-auto lg:w-44 min-h-0 lg:absolute lg:end-2 lg:top-14 z-10"
              >
                <StickyNoteTitle className="text-xl">scope</StickyNoteTitle>
                <StickyNoteContent className="text-base leading-snug">
                  site + portal + CRM webhook synced!
                </StickyNoteContent>
              </StickyNote>

              <IndexCard
                data-hero-card
                seed="hero-playbook"
                fastener="clip"
                flag="sky"
                hole
                className="min-h-0 w-full max-w-[17rem] sm:max-w-none mx-auto lg:w-64 lg:absolute lg:start-4 lg:top-[18.2rem] z-10"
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

              <div data-hero-card className="flex justify-center lg:block lg:absolute lg:end-0 lg:bottom-0">
                <Mascot pose="wave" size={160} className="h-[150px] sm:h-[160px] w-auto" />
              </div>

              <Sticker
                name="laptop-open"
                size={64}
                rotate={10}
                className="hidden lg:block lg:absolute lg:-top-5 lg:end-3 z-20"
              />
            </div>
          </div>
        </div>
      </Paper>
    </div>
  );
};

export default HomeHero;
