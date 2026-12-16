import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { portfolioProjects } from "@/data/portfolioData";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { ImageModal } from "@/components/ui/ImageModal";
import FinalCtaSection from "@/components/home/FinalCtaSection";

const FILTER_OPTIONS = ["All", "Websites", "Apps & Software", "Automation", "AI"] as const;

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof FILTER_OPTIONS)[number]>("All");
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="pb-6">
      <SEO
        title="Client Work & Case Studies — DataBuks Portfolio"
        description="Explore real websites, SaaS portals, distributor dashboards, and publishing platforms built by DataBuks."
        path="/portfolio"
      />

      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="portfolio-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-10 sm:px-12 space-y-5"
        >
          <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
            Selected Work
          </p>
          <Lettering
            as="h1"
            size="xl"
            tone="teal"
            wobble={0.35}
            seed="portfolio-h1"
            className="text-4xl sm:text-6xl"
          >
            Real systems shipped for real teams.
          </Lettering>
          <p className="max-w-2xl text-lg text-ink-soft leading-relaxed">
            Browse verified client platforms, distributor dashboards, and commercial web applications built and deployed by DataBuks.
          </p>

          <div className="flex flex-wrap gap-2 pt-2" role="group" aria-label="Filter projects by category">
            {FILTER_OPTIONS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <Button
                  key={cat}
                  type="button"
                  size="sm"
                  variant={active ? "default" : "outline"}
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </Button>
              );
            })}
          </div>
        </Paper>
      </div>

      <section className="px-3 sm:px-6 py-4">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {visibleProjects.map((project, idx) => (
            <Polaroid
              key={project.id}
              as="article"
              tape="top"
              tapeKind={idx % 2 === 0 ? "washi-stripes" : "masking"}
              tilt={idx % 3 === 0 ? -0.9 : idx % 3 === 1 ? 0.5 : 1.0}
              seed={`pf-${project.id}`}
              className="w-full max-w-none"
            >
              <button
                type="button"
                onClick={() => setModalImage({ src: project.image, alt: project.name })}
                className="block w-full cursor-zoom-in focus-ring rounded-sm"
                aria-label={`Zoom ${project.name} screenshot`}
              >
                <PolaroidImage className="aspect-[16/10]">
                  <img src={project.image} alt={project.name} loading="lazy" />
                </PolaroidImage>
              </button>
              <PolaroidCaption className="flex-col items-start gap-2 pt-2 text-left w-full">
                <div className="flex items-center justify-between w-full gap-2">
                  <h2 className="font-script text-2xl font-bold text-ink">{project.name}</h2>
                  <Badge tone="lemon" size="sm">{project.category}</Badge>
                </div>
                <p className="font-hand text-sm font-normal text-ink-soft leading-snug">
                  {project.shortSummary}
                </p>
                <div className="pt-2 flex items-center justify-between w-full border-t border-dashed border-pencil-mark/60">
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="text-sm font-bold text-link underline underline-offset-4 hover:ll-swipe inline-flex items-center gap-1"
                  >
                    <span>Case study</span>
                    <Icon name="arrow-right" size={14} />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-type text-ink-muted hover:text-ink underline"
                    >
                      Visit site
                    </a>
                  )}
                </div>
              </PolaroidCaption>
            </Polaroid>
          ))}
        </div>
      </section>

      <FinalCtaSection />

      <ImageModal
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
        imageSrc={modalImage?.src || ""}
        imageAlt={modalImage?.alt || ""}
      />
    </div>
  );
};

export default Portfolio;
