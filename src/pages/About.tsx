import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, CheckCircle2, ShieldCheck, Globe, Code2, Cpu, MapPin } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import AboutStudioAnimation from "@/components/animations/AboutStudioAnimation";

export const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About DataBuks — Software Development &amp; AI Studio</title>
        <meta
          name="description"
          content="Based in Nagpur, India and working worldwide. DataBuks builds dependable websites, portals, business automation, and AI systems with direct engineer communication."
        />
        <link rel="canonical" href="https://databuks.org/about" />
      </Helmet>

      <main className="min-h-screen bg-[#FAFAFC] text-[#0F172A]">
        <section className="bg-gradient-to-b from-white to-[#EFF6FF]/45 border-b border-[#E4E4E7] py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Nagpur, India • Working Worldwide</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A]">
                A practical software &amp; AI engineering studio.
              </h1>

              <p className="text-lg sm:text-xl text-[#475569] leading-relaxed">
                We help businesses and founders replace manual workflows, modernize their digital presence, and ship custom software that works reliably.
              </p>
            </RevealGroup>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Why DataBuks exists.</h2>
              <p className="text-[#475569] leading-relaxed">
                Many growing businesses find themselves stuck between two poor choices: large agencies with layers of non-technical account managers and bloated retainers, or rigid off-the-shelf software packages that force teams into awkward workarounds.
              </p>
              <p className="text-[#475569] leading-relaxed">
                DataBuks provides a direct alternative. You speak directly with the developers and designers building your system. We listen to how you handle enquiries, orders and internal workflows, and deliver dependable software shaped around those tasks.
              </p>

              <h3 className="text-xl font-bold text-[#0F172A] pt-3">Who we work with.</h3>
              <p className="text-[#475569] leading-relaxed">
                We work with growing companies, B2B distributors, education providers, service firms, and founders worldwide launching digital products or modernising operations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Distributors needing order & partner portals",
                  "Service firms replacing dated websites",
                  "E-commerce brands building clean storefronts",
                  "Founders launching custom web applications",
                  "Teams automating CRM & enquiry routing",
                  "Organisations adding grounded AI search",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-[#E4E4E7] text-sm text-[#0F172A] shadow-subtle"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <AboutStudioAnimation />

              <div className="card-surface p-6 sm:p-7 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] block">
                  How We Work
                </span>
                <div className="space-y-4">
                  {siteConfig.workingPractices.map((practice) => (
                    <div
                      key={practice.title}
                      className="border-b border-[#E4E4E7] pb-3 last:border-b-0 last:pb-0"
                    >
                      <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                        <span>{practice.title}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                        {practice.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-white border-t border-[#E4E4E7]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#FAFAFC] border border-[#E4E4E7] space-y-2">
              <Globe className="w-6 h-6 text-[#2563EB]" />
              <h3 className="font-bold text-lg text-[#0F172A]">Global Reach</h3>
              <p className="text-sm text-[#475569]">
                Serving clients in India and worldwide across time zones in English and Hindi.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAFAFC] border border-[#E4E4E7] space-y-2">
              <Code2 className="w-6 h-6 text-[#2563EB]" />
              <h3 className="font-bold text-lg text-[#0F172A]">Full Ownership</h3>
              <p className="text-sm text-[#475569]">
                Repositories, cloud accounts, and deployed software remain 100% under your control.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAFAFC] border border-[#E4E4E7] space-y-2">
              <Cpu className="w-6 h-6 text-[#2563EB]" />
              <h3 className="font-bold text-lg text-[#0F172A]">Applied AI &amp; R&amp;D</h3>
              <p className="text-sm text-[#475569]">
                Building custom RAG workflows plus our upcoming Sales &amp; Voice Agent products.
              </p>
            </div>
          </div>

          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 pt-10 flex justify-center">
            <Link to="/contact" className="btn-primary px-7 py-3.5 text-sm sm:text-base group">
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 btn-arrow-shift" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
