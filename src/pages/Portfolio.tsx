import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { portfolioProjects } from "@/data/portfolioData";
import { ImageModal } from "@/components/ui/ImageModal";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { ArrowRight, ExternalLink, ZoomIn, Check } from "lucide-react";

export const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [modalImage, setModalImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const categories = ["All", "Websites", "Apps & Software", "Automation", "AI"];

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Portfolio & Case Studies — DataBuks Selected Work</title>
        <meta
          name="description"
          content="Explore real websites, web applications, portals, and automations delivered by DataBuks for businesses and founders worldwide."
        />
        <link rel="canonical" href="https://databuks.org/portfolio" />
      </Helmet>

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                Selected Work
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading">
                Websites, apps & software delivered for businesses across industries.
              </h1>
              <p className="text-base sm:text-[17px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                Review our delivered projects across real estate, B2B distribution, education, manufacturing, and e-commerce. Real screenshots and straightforward delivery.
              </p>
            </RevealGroup>

            <div className="flex flex-wrap items-center gap-2 pt-8" role="tablist" aria-label="Project categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors duration-200 focus-ring ${
                    selectedCategory === cat
                      ? "bg-[#70283D] text-white dark:bg-[#F0D5C4] dark:text-[#30101A] border-transparent shadow-subtle"
                      : "bg-[#FFFCF8] dark:bg-[#2D2025] text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] border-[#DDC7C1] dark:border-[#50363F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <SpotlightCard
                  key={project.slug}
                  className="bg-[#FFFCF8] dark:bg-[#2D2025] rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card flex flex-col justify-between group"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="bg-[#F1E2D6] dark:bg-[#24191D] p-3.5 border-b border-[#DDC7C1] dark:border-[#50363F] relative">
                        <div className="relative rounded-lg overflow-hidden border border-[#DDC7C1] dark:border-[#50363F] bg-[#FBF3EB] dark:bg-[#191214]">
                          <img
                            src={project.image}
                            alt={`${project.name} screenshot`}
                            className="w-full h-48 sm:h-52 object-cover object-top transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setModalImage({
                                src: project.image,
                                alt: project.name,
                                caption: `${project.name} — ${project.tagline}`,
                              })
                            }
                            className="absolute inset-0 bg-[#302125]/60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity focus-ring"
                            aria-label={`Enlarge ${project.name} screenshot`}
                          >
                            <span className="bg-[#70283D] text-white px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1 shadow">
                              <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] border border-[#DDC7C1] dark:border-[#50363F]">
                            {project.category}
                          </span>
                          <span className="text-xs text-[#705D60] dark:text-[#D1BDBF]">• {project.industry}</span>
                        </div>

                        <h2 className="text-xl font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                          <Link to={`/portfolio/${project.slug}`} className="hover:underline focus-ring rounded">
                            {project.name}
                          </Link>
                        </h2>
                        <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] font-medium mt-0.5">
                          {project.tagline}
                        </p>

                        <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-3 leading-relaxed line-clamp-3">
                          {project.shortSummary}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#DDC7C1] dark:border-[#50363F]">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#302125] dark:text-[#FFF5EE] block mb-1.5">
                            Delivered Highlights:
                          </span>
                          <ul className="space-y-1">
                            {project.deliveredCapabilities.slice(0, 2).map((cap, i) => (
                              <li key={i} className="flex items-start gap-1.5 text-xs text-[#705D60] dark:text-[#D1BDBF]">
                                <Check className="w-3 h-3 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-4 border-t border-[#DDC7C1] dark:border-[#50363F] flex items-center justify-between">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70283D] dark:text-[#F0D5C4] group-hover:underline focus-ring rounded"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] focus-ring rounded"
                        >
                          <span>Live link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-t border-[#DDC7C1] dark:border-[#50363F] py-14 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
              Have a similar project in mind?
            </h2>
            <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
              We can help you scope requirements, design the interface, and build custom software matching your workflow.
            </p>
            <div className="pt-5">
              <Link to="/contact" className="btn-primary px-6 py-3.5 text-sm group">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {modalImage && (
        <ImageModal
          isOpen={!!modalImage}
          onClose={() => setModalImage(null)}
          imageSrc={modalImage.src}
          imageAlt={modalImage.alt}
          caption={modalImage.caption}
        />
      )}
    </>
  );
};

export default Portfolio;
