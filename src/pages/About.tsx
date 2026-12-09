import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/siteConfig";
import AboutStudioAnimation from "@/components/animations/AboutStudioAnimation";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import {
  MapPin,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";

export const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About DataBuks — Software Development & AI Studio</title>
        <meta
          name="description"
          content="Learn about DataBuks: an independent software studio based in Nagpur, India building websites, custom software and AI workflows for businesses worldwide."
        />
        <link rel="canonical" href="https://databuks.org/about" />
      </Helmet>

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
                <span>{siteConfig.brand.addressSummary}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading">
                Practical software development, built around how your business works.
              </h1>
              <p className="text-base sm:text-[17px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                DataBuks is an independent software studio based in Nagpur, India. We partner with business owners, operations teams and founders worldwide to build websites, custom applications, and AI workflows.
              </p>
            </RevealGroup>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-6 text-[#302125] dark:text-[#FFF5EE] leading-relaxed text-base">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                  Why DataBuks exists.
                </h2>
                <p className="text-[#705D60] dark:text-[#D1BDBF]">
                  Many growing businesses find themselves stuck between two poor choices: large agencies with layers of non-technical account managers and bloated retainers, or rigid off-the-shelf software packages that force teams into awkward workarounds.
                </p>
                <p className="text-[#705D60] dark:text-[#D1BDBF]">
                  DataBuks provides a direct alternative. You speak directly with the developers and designers building your system. We listen to how you handle enquiries, orders and internal workflows, and deliver dependable software shaped around those tasks.
                </p>

                <h3 className="text-xl font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading pt-4">
                  Who we work with.
                </h3>
                <p className="text-[#705D60] dark:text-[#D1BDBF]">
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
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 bg-[#FFFCF8] dark:bg-[#2D2025] p-3.5 rounded-xl border border-[#DDC7C1] dark:border-[#50363F] text-xs sm:text-sm text-[#302125] dark:text-[#FFF5EE] shadow-subtle"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <AboutStudioAnimation />

                <div className="bg-[#FFFCF8] dark:bg-[#2D2025] rounded-2xl p-6 sm:p-7 border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                    How We Work
                  </span>

                  <div className="space-y-4">
                    {siteConfig.workingPractices.map((practice) => (
                      <div
                        key={practice.title}
                        className="border-b border-[#DDC7C1] dark:border-[#50363F] pb-3 last:border-b-0 last:pb-0"
                      >
                        <h4 className="text-sm font-bold text-[#302125] dark:text-[#FFF5EE] flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB]" />
                          <span>{practice.title}</span>
                        </h4>
                        <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-1 leading-relaxed">
                          {practice.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F1E2D6] dark:bg-[#24191D] rounded-2xl p-6 border border-[#DDC7C1] dark:border-[#50363F] space-y-3 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#70283D] dark:text-[#F0D5C4] text-xs font-bold uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>Studio Location</span>
                  </div>
                  <h4 className="text-base font-bold text-[#302125] dark:text-[#FFF5EE]">
                    Based in Nagpur, India. Working worldwide.
                  </h4>
                  <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                    We collaborate closely with clients locally and remotely across time zones. Consultations are available in English and Hindi.
                  </p>
                  <div className="pt-1 text-xs font-semibold text-[#70283D] dark:text-[#F0D5C4]">
                    Phone & WhatsApp: {siteConfig.brand.phoneDisplay}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F1E2D6] dark:bg-[#24191D] py-16 md:py-20 border-y border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] mb-2 block">
                Engineering Approach
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                Technology choices you can maintain long term.
              </h2>
              <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                We rely on proven web foundations so your software remains fast, secure, and straightforward for any developer to extend.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-6 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] flex items-center justify-center mb-4 border border-[#C58F95]/50 dark:border-[#50363F]">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                  Modern Web Foundations
                </h3>
                <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                  Applications built with React, Next.js, TypeScript and clean CSS. Readable codebases that you own completely.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-6 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] flex items-center justify-center mb-4 border border-[#C58F95]/50 dark:border-[#50363F]">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                  Dependable Data Architecture
                </h3>
                <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                  Structured PostgreSQL databases with role-based permissions, clean relationships, and dependable backup policies.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-6 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] flex items-center justify-center mb-4 border border-[#C58F95]/50 dark:border-[#50363F]">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                  Practical Integrations
                </h3>
                <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                  Clean connections to payment gateways, CRM tools, messaging APIs, and AI providers with proper fallback handling.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] py-14 md:py-16 border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#70283D] dark:text-[#FFF5EE]">
              Let's talk about what you want to build.
            </h2>
            <p className="text-[#705D60] dark:text-[#D1BDBF] text-sm md:text-base mt-2.5 leading-relaxed">
              Whether you need a fresh website, custom app, or connected workflow, start with a straightforward conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-6">
              <Link to="/contact" className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto btn-secondary px-5 py-3.5 text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
