import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { insightsData } from "@/data/insights";
import { siteConfig } from "@/data/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insightsData.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: [{ url: article.image }],
    },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Organization", name: siteConfig.brand.legalName },
    publisher: { "@type": "Organization", name: siteConfig.brand.legalName },
    image: `${siteConfig.brand.websiteUrl}${article.image}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <section className="bg-[#0A1F44] text-white py-14 lg:py-20 border-b border-[#122B5B]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-4">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </Link>
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
            <span className="px-2.5 py-0.5 rounded bg-[#007CC3] text-white">{article.tag}</span>
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{article.title}</h1>
          <p className="text-lg text-slate-200 leading-relaxed">{article.excerpt}</p>
        </div>
      </section>

      <article className="py-14 lg:py-20 bg-white dark:bg-[#071226]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D]">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="w-full max-h-[420px] object-cover"
            />
          </div>

          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-2xl font-bold">{sec.heading}</h2>
                {sec.body.map((p) => (
                  <p
                    key={p}
                    className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {article.faqs && article.faqs.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-3">
              <h2 className="text-xl font-bold">Quick FAQ</h2>
              {article.faqs.map((f) => (
                <div key={f.question} className="space-y-1">
                  <h3 className="font-bold text-base">{f.question}</h3>
                  <p className="text-sm text-[#475569] dark:text-slate-300">{f.answer}</p>
                </div>
              ))}
            </div>
          )}

          <div className="p-7 rounded-2xl bg-[#0A1F44] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Discuss implementing this for your team</h3>
              <p className="text-sm text-slate-300 mt-1">
                Book a scoped technical walkthrough with DataBuks engineers.
              </p>
            </div>
            <Link href="/contact" className="btn-warm shrink-0">
              <span>Contact Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
