import React, { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { portfolioProjects } from "@/data/portfolioData";
import { ImageModal } from "@/components/ui/ImageModal";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Wrench,
  ShieldCheck,
  ZoomIn,
} from "lucide-react";

export const CaseStudyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [modalOpen, setModalOpen] = useState(false);

  const project = portfolioProjects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <>
      <Helmet>
        <title>{`${project.name} Case Study — DataBuks`}</title>
        <meta name="description" content={project.shortSummary} />
        <link rel="canonical" href={`https://databuks.org/portfolio/${project.slug}`} />
      </Helmet>

      <main className="min-h-screen bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] transition-colors duration-200">
        {/* Breadcrumb */}
        <div className="bg-[#EDF1FC] dark:bg-[#10172A] border-b border-[#D9E1F1] dark:border-[#2B3853] py-4 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all projects</span>
            </Link>
          </div>
        </div>

        {/* Hero Banner */}
        <section className="bg-[#EDF1FC] dark:bg-[#10172A] border-b border-[#D9E1F1] dark:border-[#2B3853] py-12 md:py-16 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FFFFFF] dark:bg-[#151E33] text-[#5146E5] dark:text-[#62DDEB] border border-[#D9E1F1] dark:border-[#2B3853]">
                  {project.category}
                </span>
                <span className="text-xs text-[#52617B] dark:text-[#B6C2D9] font-medium">
                  {project.industry}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading">
                {project.name}
              </h1>

              <p className="text-lg text-[#15203A] dark:text-[#F4F7FF] leading-relaxed font-medium">
                {project.tagline}
              </p>

              <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                {project.shortSummary}
              </p>

              {project.liveUrl && (
                <div className="pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-4 py-2 text-xs bg-[#FFFFFF]/80 dark:bg-[#151E33]"
                  >
                    <span>Visit Live Project</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Real Screenshot Showcase */}
        <section className="py-10 md:py-14 bg-[#F7F9FF] dark:bg-[#080C18] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-4 sm:p-6 border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
              <div className="relative rounded-xl overflow-hidden border border-[#D9E1F1] dark:border-[#2B3853] bg-[#F7F9FF] dark:bg-[#080C18] group">
                <img
                  src={project.image}
                  alt={`${project.name} application screenshot`}
                  className="w-full h-auto max-h-[550px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="absolute inset-0 bg-[#080C18]/60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity focus-ring"
                  aria-label="Enlarge screenshot"
                >
                  <span className="bg-[#5146E5] text-white px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 shadow">
                    <ZoomIn className="w-4 h-4" /> Enlarge full screenshot
                  </span>
                </button>
              </div>
              <p className="text-center text-xs text-[#52617B] dark:text-[#B6C2D9] mt-3">
                Real interface preview of {project.name}. Client proprietary data has been masked for confidentiality.
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Case Study Breakdown */}
        <section className="pb-16 md:pb-24 bg-[#F7F9FF] dark:bg-[#080C18] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-8">
                <div className="bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-6 sm:p-8 border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
                  <h2 className="text-xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading mb-3">
                    Client Context
                  </h2>
                  <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    {project.clientContext}
                  </p>
                </div>

                <div className="bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-6 sm:p-8 border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-[#5146E5] dark:text-[#62DDEB] shrink-0" />
                    <h2 className="text-xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                      The Operational Challenge
                    </h2>
                  </div>
                  <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    {project.clientProblem}
                  </p>
                </div>

                <div className="bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-6 sm:p-8 border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
                  <h2 className="text-xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading mb-3">
                    Exact Role & Scope
                  </h2>
                  <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    {project.databuksContribution}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#D9E1F1] dark:border-[#2B3853]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF] block mb-3">
                      Delivered Capabilities:
                    </span>
                    <ul className="space-y-2">
                      {project.deliveredCapabilities.map((cap, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-[#15203A] dark:text-[#F4F7FF]">
                          <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#EDF1FC] dark:bg-[#10172A] rounded-2xl p-6 sm:p-8 border border-[#D9E1F1] dark:border-[#2B3853] shadow-subtle">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-[#087C8B] dark:text-[#62DDEB] shrink-0" />
                    <h2 className="text-xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                      Deliverable Outcome
                    </h2>
                  </div>
                  <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    {project.factualOutcome}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-6 border border-[#D9E1F1] dark:border-[#2B3853] space-y-5 shadow-card">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB]">
                    Project Summary
                  </h3>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <span className="text-[#52617B] dark:text-[#B6C2D9] block">Category:</span>
                      <span className="font-semibold text-[#15203A] dark:text-[#F4F7FF]">{project.category}</span>
                    </div>
                    <div>
                      <span className="text-[#52617B] dark:text-[#B6C2D9] block">Industry:</span>
                      <span className="font-semibold text-[#15203A] dark:text-[#F4F7FF]">{project.industry}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D9E1F1] dark:border-[#2B3853]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF] block mb-2 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" /> Technologies Used:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#EDF1FC] dark:bg-[#10172A] text-[#15203A] dark:text-[#F4F7FF] border border-[#D9E1F1] dark:border-[#2B3853]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] rounded-2xl p-6 space-y-4 shadow-subtle">
                  <h3 className="text-lg font-bold font-heading text-[#15203A] dark:text-[#F4F7FF]">
                    Discuss a project like this.
                  </h3>
                  <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    Have similar requirements? Let’s review your workflow and prepare a clear written estimate.
                  </p>
                  <Link
                    to="/contact"
                    className="w-full btn-primary px-4 py-2.5 text-xs group"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {modalOpen && (
        <ImageModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          imageSrc={project.image}
          imageAlt={project.name}
          caption={`${project.name} — ${project.tagline}`}
        />
      )}
    </>
  );
};

export default CaseStudyDetail;
