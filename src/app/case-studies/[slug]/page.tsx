import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { caseStudies } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((c) => c.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.shortSummary,
    alternates: { canonical: `/case-studies/${project.slug}` },
    openGraph: {
      title: `${project.name} | Databuks Case Study`,
      description: project.shortSummary,
      images: [{ url: project.image }],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = caseStudies.find((c) => c.slug === slug);
  if (!project) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.brand.websiteUrl },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${siteConfig.brand.websiteUrl}/case-studies` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${siteConfig.brand.websiteUrl}/case-studies/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#0A1F44] text-white py-14 lg:py-20 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                <span className="px-3 py-1 rounded-full bg-[#007CC3] text-white">
                  {project.category}
                </span>
                <span className="text-slate-300">{project.industry}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold">{project.name}</h1>
              <p className="text-lg text-slate-200 max-w-2xl">{project.shortSummary}</p>
            </div>
            {project.liveUrl && (
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-warm"
                >
                  <span>Visit Live Deployment</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-white shadow-enterprise">
            <img
              src={project.image}
              alt={project.name}
              className="w-full max-h-[560px] object-cover object-top"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-3">
                <h2 className="text-xl font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  Client Context &amp; Challenge
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {project.clientContext}
                </p>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {project.clientProblem}
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-4">
                <h2 className="text-xl font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  Architecture &amp; Capabilities Shipped
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {project.databuksContribution}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {project.deliveredCapabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5 text-[#007CC3] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                  Delivered Outcome
                </h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {project.factualOutcome}
                </p>
                <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E3A6D]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F4F6FA] dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0A1F44] text-white space-y-4">
                <h3 className="text-lg font-bold">Need something similar?</h3>
                <p className="text-sm text-slate-300">
                  Discuss your workflows directly with our engineering team.
                </p>
                <Link href="/contact" className="btn-warm w-full justify-center text-sm">
                  <span>Request Scoping Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
