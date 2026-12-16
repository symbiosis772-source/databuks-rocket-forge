import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { portfolioProjects } from "@/data/portfolioData";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
import { Lettering } from "@/components/ui/lettering";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import ImageModal from "@/components/ui/ImageModal";

export const WorkInvitation: React.FC = () => {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);
  const featured = portfolioProjects.slice(0, 3);
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 px-3 sm:px-6" aria-labelledby="work-section-heading">
      <div className="mx-auto max-w-6xl space-y-10">
        <div data-gsap-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
          <div className="max-w-2xl space-y-3">
            <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-ink-soft">
              Selected Client Work
            </p>
            <Lettering
              as="h2"
              id="work-section-heading"
              size="lg"
              tone="teal"
              wobble={0.3}
              seed="home-work-h2"
              className="text-4xl sm:text-5xl"
            >
              Websites, portals &amp; systems we&rsquo;ve shipped
            </Lettering>
            <p className="text-lg text-ink-soft leading-relaxed">
              Explore live client software, B2B distributor portals, and publishing platforms built by our team.
            </p>
          </div>

          <Button asChild variant="outline" size="lg" className="shrink-0 self-start md:self-auto">
            <Link to="/portfolio">
              <span>Explore Full Portfolio</span>
              <Icon name="arrow-right" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {featured.map((project, idx) => (
            <div key={project.id} data-gsap-reveal className="flex flex-col items-center">
              <Polaroid
                as="article"
                tape="top"
                tapeKind={idx === 1 ? "masking" : "washi-stripes"}
                tilt={idx === 0 ? -1.1 : idx === 1 ? 0.6 : 1.0}
                seed={`work-pol-${project.id}`}
                className="w-full max-w-sm"
              >
                <button
                  type="button"
                  onClick={() => setModalImage({ src: project.image, alt: project.name })}
                  className="block w-full text-left cursor-zoom-in focus-ring rounded-sm"
                  aria-label={`Zoom screenshot of ${project.name}`}
                >
                  <PolaroidImage className="aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      loading="lazy"
                    />
                  </PolaroidImage>
                </button>
                <PolaroidCaption className="flex-col items-start gap-2 pt-2 text-left w-full">
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="font-script text-2xl font-bold text-ink">{project.name}</span>
                    <Badge tone="lemon" size="sm">{project.category}</Badge>
                  </div>
                  <p className="font-hand text-sm font-normal text-ink-soft leading-snug">
                    {project.tagline}
                  </p>
                  <div className="pt-1 flex items-center justify-between w-full">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="text-sm font-bold text-link underline underline-offset-4 hover:ll-swipe inline-flex items-center gap-1"
                    >
                      <span>Read case study</span>
                      <Icon name="arrow-right" size={14} />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-type text-ink-muted hover:text-ink underline"
                      >
                        Live site
                      </a>
                    )}
                  </div>
                </PolaroidCaption>
              </Polaroid>
            </div>
          ))}
        </div>
      </div>

      <ImageModal
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
        imageSrc={modalImage?.src || ""}
        imageAlt={modalImage?.alt || ""}
      />
    </section>
  );
};

export default WorkInvitation;
