import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import {
  FileText,
  Clock,
  Layers,
  ArrowRight,
  Server,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export const Pricing: React.FC = () => {
  const scopeGuidance = [
    {
      range: "Under ₹25,000",
      typicalFit: "Focused landing pages or single-page business sites",
      scope:
        "Single-page responsive design, essential contact/WhatsApp links, fast mobile loading, and basic SEO meta tags.",
    },
    {
      range: "₹25,000 – ₹50,000",
      typicalFit: "Multi-page company websites & digital catalogues",
      scope:
        "Multi-page business websites (Home, About, Services, Contact, Portfolio), custom enquiry forms, product catalogues, and responsive mobile architecture.",
    },
    {
      range: "₹50,000 – ₹1,00,000",
      typicalFit: "E-commerce stores & advanced workflow automations",
      scope:
        "Direct-to-consumer e-commerce storefronts, payment gateway integration (Razorpay/UPI), multi-step webhook automations, or focused administrative dashboards.",
    },
    {
      range: "₹1,00,000 – ₹3,00,000",
      typicalFit: "Custom web applications, portals & startup MVPs",
      scope:
        "Full web applications with role-based access control (Admin, Staff, Customer), relational database architecture, quotation engines, and customer self-service portals.",
    },
    {
      range: "₹3,00,000+",
      typicalFit: "Complex distribution ERPs & bespoke systems",
      scope:
        "Multi-branch ERPs, complex inventory formulation workflows, automated reporting, and bespoke software systems.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Project Scope & Estimates — DataBuks Transparent Pricing</title>
        <meta
          name="description"
          content="Understand how DataBuks estimates website, software, and automation projects. Clear written scopes, milestone reviews, and transparent pricing."
        />
        <link rel="canonical" href="https://databuks.org/pricing" />
      </Helmet>

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        {/* Header Hero */}
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                Transparent Engagement
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#302125] dark:text-[#FFF5EE] font-heading">
                Project Scope & Estimates
              </h1>
              <p className="text-base sm:text-lg text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                We believe software projects succeed when scope is clear from day one. Rather than selling rigid packages with hidden exclusions, every project begins with a tailored, written proposal.
              </p>
            </RevealGroup>
          </div>
        </section>

        {/* How Estimates Are Prepared */}
        <section className="py-16 md:py-20 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] mb-2 block">
                Methodology
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#302125] dark:text-[#FFF5EE] font-heading">
                How we prepare project estimates.
              </h2>
              <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                Our estimates reflect the actual development effort required to build and test your solution reliably.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-6 sm:p-7 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#D6A0AB] border border-[#DDC7C1] dark:border-[#50363F] flex items-center justify-center mb-4">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#302125] dark:text-[#FFF5EE] font-heading">
                  1. Discovery & Screen Mapping
                </h3>
                <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                  We itemise each screen, form, user role, and external API connection required so you see exactly what is being estimated.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-6 sm:p-7 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#D6A0AB] border border-[#DDC7C1] dark:border-[#50363F] flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#302125] dark:text-[#FFF5EE] font-heading">
                  2. Milestone Scheduling
                </h3>
                <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                  We break delivery into clear checkpoints (e.g. Design Review, Alpha Build, Staging Review, Launch Handover) with tied milestones.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-6 sm:p-7 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#D6A0AB] border border-[#DDC7C1] dark:border-[#50363F] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#302125] dark:text-[#FFF5EE] font-heading">
                  3. Fixed Scope Agreement
                </h3>
                <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                  Once agreed in writing, your fee remains fixed for that defined scope. If requirements expand during build, changes are quoted separately before work starts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scope Guidance Table */}
        <section className="py-16 md:py-20 bg-[#F1E2D6] dark:bg-[#24191D] border-y border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] mb-2 block">
                Scope Guidelines (INR)
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#302125] dark:text-[#FFF5EE] font-heading">
                General project scope ranges.
              </h2>
              <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                These ranges indicate what level of functionality typically fits within various scopes. All projects receive an exact written quote based on your specific requirements.
              </p>
            </div>

            <div className="space-y-4">
              {scopeGuidance.map((item) => (
                <div
                  key={item.range}
                  className="bg-[#FFFCF8] dark:bg-[#2D2025] rounded-2xl p-6 border border-[#DDC7C1] dark:border-[#50363F] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-card"
                >
                  <div className="md:w-1/4">
                    <span className="text-xl font-bold font-mono text-[#70283D] dark:text-[#D6A0AB] block">
                      {item.range}
                    </span>
                    <span className="text-xs font-semibold text-[#302125] dark:text-[#FFF5EE] mt-0.5 block">
                      {item.typicalFit}
                    </span>
                  </div>

                  <div className="md:w-1/2">
                    <p className="text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                      {item.scope}
                    </p>
                  </div>

                  <div className="md:w-1/4 flex md:justify-end">
                    <Link
                      to="/contact"
                      className="btn-secondary px-4 py-2 text-xs bg-[#FBF3EB] dark:bg-[#24191D] group"
                    >
                      <span>Request estimate</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-4 text-center">
              All base ranges shown in Indian Rupees (₹). International billing options and GST details are clearly stated on formal estimates.
            </p>
          </div>
        </section>

        {/* Third-Party Operational Costs */}
        <section className="py-16 md:py-20 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] mb-2 block">
                Ongoing Transparency
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#302125] dark:text-[#FFF5EE] font-heading">
                Third-party operating costs to anticipate.
              </h2>
              <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] mt-2 leading-relaxed">
                We separate development fees from ongoing third-party infrastructure. You pay service providers directly, ensuring you retain full control over your accounts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-5 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <Server className="w-5 h-5 text-[#70283D] dark:text-[#D6A0AB] mb-2.5" />
                <h3 className="text-sm font-bold text-[#302125] dark:text-[#FFF5EE]">
                  Domain Name
                </h3>
                <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-1.5 leading-relaxed">
                  Paid annually directly to registrars like Cloudflare, Namecheap, or GoDaddy.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-5 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <Layers className="w-5 h-5 text-[#70283D] dark:text-[#D6A0AB] mb-2.5" />
                <h3 className="text-sm font-bold text-[#302125] dark:text-[#FFF5EE]">
                  Cloud Hosting / Server
                </h3>
                <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-1.5 leading-relaxed">
                  Static sites qualify for generous free tiers (Vercel/Cloudflare). Dynamic databases scale with usage.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-5 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <MessageSquare className="w-5 h-5 text-[#70283D] dark:text-[#D6A0AB] mb-2.5" />
                <h3 className="text-sm font-bold text-[#302125] dark:text-[#FFF5EE]">
                  WhatsApp & Messaging APIs
                </h3>
                <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-1.5 leading-relaxed">
                  Official WhatsApp Business Cloud API bills per conversation directly based on real messaging volume.
                </p>
              </div>

              <div className="bg-[#FFFCF8] dark:bg-[#2D2025] p-5 rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] shadow-card">
                <CheckCircle2 className="w-5 h-5 text-[#70283D] dark:text-[#D6A0AB] mb-2.5" />
                <h3 className="text-sm font-bold text-[#302125] dark:text-[#FFF5EE]">
                  Payment Gateways
                </h3>
                <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-1.5 leading-relaxed">
                  Providers like Razorpay or Stripe charge standard processing rates directly on completed transactions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tailored Estimate CTA */}
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] text-[#302125] dark:text-[#FFF5EE] py-14 md:py-16 border-t border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#302125] dark:text-[#FFF5EE]">
              Request a tailored project estimate.
            </h2>
            <p className="text-[#705D60] dark:text-[#D1BDBF] text-sm md:text-base mt-2.5 leading-relaxed">
              Share your business requirements. We’ll review your details and respond with a structured written proposal and delivery timeline.
            </p>
            <div className="pt-6">
              <Link
                to="/contact"
                className="btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Request a Tailored Estimate</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Pricing;
