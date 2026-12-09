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

      <main className="min-h-screen bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] transition-colors duration-200">
        {/* Header Hero */}
        <section className="bg-[#EDF1FC] dark:bg-[#10172A] border-b border-[#D9E1F1] dark:border-[#2B3853] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>{siteConfig.brand.addressSummary}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading">
                Practical software development, built around how your business works.
              </h1>
              <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                DataBuks is an independent software studio based in Nagpur, India. We partner with business owners, operations teams and founders worldwide to build websites, custom applications, and AI workflows.
              </p>
            </RevealGroup>
          </div>
        </section>

        {/* Narrative Section */}
        <section className="py-16 md:py-20 bg-[#F7F9FF] dark:bg-[#080C18] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-6 text-[#15203A] dark:text-[#F4F7FF] leading-relaxed text-sm sm:text-base">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                  Why DataBuks exists.
                </h2>
                <p className="text-[#52617B] dark:text-[#B6C2D9]">
                  Many growing businesses find themselves stuck between two poor choices: large agencies with layers of non-technical account managers and bloated retainers, or rigid off-the-shelf software packages that force teams into awkward workarounds.
                </p>
                <p className="text-[#52617B] dark:text-[#B6C2D9]">
                  DataBuks provides a direct alternative. You speak directly with the developers and designers building your system. We listen to how you handle enquiries, orders and internal workflows, and deliver dependable software shaped around those tasks.
                </p>

                <h3 className="text-xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading pt-4">
                  Who we work with.
                </h3>
                <p className="text-[#52617B] dark:text-[#B6C2D9]">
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
                      className="flex items-start gap-2 bg-[#FFFFFF] dark:bg-[#151E33] p-3.5 rounded-xl border border-[#D9E1F1] dark:border-[#2B3853] text-xs text-[#15203A] dark:text-[#F4F7FF] shadow-subtle"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-5 space-y-6">
                <AboutStudioAnimation />

                <div className="bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-6 sm:p-7 border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
                    How We Work
                  </span>

                  <div className="space-y-4">
                    {siteConfig.workingPractices.map((practice) => (
                      <div
                        key={practice.title}
                        className="border-b border-[#D9E1F1] dark:border-[#2B3853] pb-3 last:border-b-0 last:pb-0"
                      >
                        <h4 className="text-sm font-bold text-[#15203A] dark:text-[#F4F7FF] flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB]" />
                          <span>{practice.title}</span>
                        </h4>
                        <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] mt-1 leading-relaxed">
                          {practice.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location Box */}
                <div className="bg-[#EDF1FC] dark:bg-[#10172A] rounded-2xl p-6 border border-[#D9E1F1] dark:border-[#2B3853] space-y-3 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#5146E5] dark:text-[#62DDEB] text-xs font-bold uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>Studio Location</span>
                  </div>
                  <h4 className="text-base font-bold text-[#15203A] dark:text-[#F4F7FF]">
                    Based in Nagpur, India. Working worldwide.
                  </h4>
                  <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    We collaborate closely with clients locally and remotely across time zones. Consultations are available in English and Hindi.
                  </p>
                  <div className="pt-1 text-xs font-semibold text-[#15203A] dark:text-[#F4F7FF]">
                    Phone & WhatsApp: {siteConfig.brand.phoneDisplay}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Philosophy */}
        <section className="bg-[#EDF1FC] dark:bg-[#10172A] py-16 md:py-20 border-y border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] mb-2 block">
                Engineering Approach
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                Technology choices you can maintain long term.
              </h2>
              <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] mt-2 leading-relaxed">
                We rely on proven web foundations so your software remains fast, secure, and straightforward for any developer to extend.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FFFFFF] dark:bg-[#151E33] p-6 rounded-2xl border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] text-[#5146E5] dark:text-[#62DDEB] flex items-center justify-center mb-4 border border-[#D9E1F1] dark:border-[#2B3853]">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                  Modern Web Foundations
                </h3>
                <p className="text-xs md:text-sm text-[#52617B] dark:text-[#B6C2D9] mt-2 leading-relaxed">
                  Applications built with React, Next.js, TypeScript and clean CSS. Readable codebases that you own completely.
                </p>
              </div>

              <div className="bg-[#FFFFFF] dark:bg-[#151E33] p-6 rounded-2xl border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] text-[#087C8B] dark:text-[#62DDEB] flex items-center justify-center mb-4 border border-[#D9E1F1] dark:border-[#2B3853]">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                  Dependable Data Architecture
                </h3>
                <p className="text-xs md:text-sm text-[#52617B] dark:text-[#B6C2D9] mt-2 leading-relaxed">
                  Structured PostgreSQL databases with role-based permissions, clean relationships, and dependable backup policies.
                </p>
              </div>

              <div className="bg-[#FFFFFF] dark:bg-[#151E33] p-6 rounded-2xl border border-[#D9E1F1] dark:border-[#2B3853] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] text-[#5146E5] dark:text-[#635BFF] flex items-center justify-center mb-4 border border-[#D9E1F1] dark:border-[#2B3853]">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#15203A] dark:text-[#F4F7FF] font-heading">
                  Practical Integrations
                </h3>
                <p className="text-xs md:text-sm text-[#52617B] dark:text-[#B6C2D9] mt-2 leading-relaxed">
                  Clean connections to payment gateways, CRM tools, messaging APIs, and AI providers with proper fallback handling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] py-14 md:py-16 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#15203A] dark:text-[#F4F7FF]">
              Let's talk about what you want to build.
            </h2>
            <p className="text-[#52617B] dark:text-[#B6C2D9] text-sm md:text-base mt-2.5 leading-relaxed">
              Whether you need a fresh website, custom app, or connected workflow, start with a straightforward conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-6">
              <Link
                to="/contact"
                className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto btn-secondary px-5 py-3.5 text-sm bg-[#FFFFFF]/70 dark:bg-[#151E33]/70"
              >
                <MessageSquare className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB]" />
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
