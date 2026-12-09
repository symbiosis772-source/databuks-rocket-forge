import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/siteConfig";
import SalesAgentProductAnimation from "@/components/animations/SalesAgentProductAnimation";
import VoiceAgentProductAnimation from "@/components/animations/VoiceAgentProductAnimation";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import {
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export const Products: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Products by DataBuks — AI Tools in Development</title>
        <meta
          name="description"
          content="We’re developing our own AI products alongside our client services. Explore our upcoming Sales Agent and Customizable Voice Agent."
        />
        <link rel="canonical" href="https://databuks.org/products" />
      </Helmet>

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        {/* 1. Page Header */}
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] py-16 md:py-24 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
                <span>In-House Products</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                Products by DataBuks
              </h1>

              <p className="text-lg sm:text-xl text-[#705D60] dark:text-[#D1BDBF] leading-relaxed pt-1">
                We’re developing our own AI products alongside our client services. Explore what’s coming next.
              </p>
            </RevealGroup>
          </div>
        </section>

        {/* 2. Product 1: Sales Agent */}
        <section
          id="sales-agent"
          className="py-16 md:py-24 border-b border-[#DDC7C1] dark:border-[#50363F] bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#70283D]/10 dark:bg-[#D6A0AB]/20 border border-[#C58F95] dark:border-[#D6A0AB]/40 text-[#70283D] dark:text-[#F0D5C4] text-xs font-bold uppercase tracking-wider">
                    Coming soon
                  </span>
                  <span className="text-xs font-mono text-[#705D60] dark:text-[#D1BDBF]">
                    Product 01
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                    Sales Agent
                  </h2>
                  <p className="text-base sm:text-lg text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                    An upcoming sales-agent product from DataBuks. Contact us to discuss your sales workflow and learn more about the product being developed.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] space-y-3 shadow-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                    Planned Workflow Focus
                  </span>
                  <ul className="space-y-2.5 text-sm text-[#302125] dark:text-[#FFF5EE]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>Guides visitors with relevant questions around what your business offers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>Collects useful enquiry context before handing off to your team.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>Designed for smooth handover to human sales representatives.</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/contact?product=sales-agent"
                    className="btn-primary px-6 py-3.5 text-sm group"
                  >
                    <span>Enquire About Sales Agent</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  </Link>

                  <a
                    href="https://databuks-frontend.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-6 py-3.5 text-sm"
                  >
                    <span>Preview prototype</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 w-full">
                <SalesAgentProductAnimation />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Product 2: Customizable Voice Agent */}
        <section
          id="voice-agent"
          className="py-16 md:py-24 border-b border-[#DDC7C1] dark:border-[#50363F] bg-[#F1E2D6] dark:bg-[#24191D] transition-colors duration-200"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 w-full">
                <VoiceAgentProductAnimation />
              </div>

              <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#70283D]/10 dark:bg-[#D6A0AB]/20 border border-[#C58F95] dark:border-[#D6A0AB]/40 text-[#70283D] dark:text-[#F0D5C4] text-xs font-bold uppercase tracking-wider">
                    Coming soon
                  </span>
                  <span className="text-xs font-mono text-[#705D60] dark:text-[#D1BDBF]">
                    Product 02
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                    Customizable Voice Agent
                  </h2>
                  <p className="text-base sm:text-lg text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                    A customizable voice-agent product being developed around business-specific conversations and workflows. Talk to us about your requirements and the available customisation.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] space-y-3 shadow-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                    Customisation Focus
                  </span>
                  <ul className="space-y-2.5 text-sm text-[#302125] dark:text-[#FFF5EE]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>Conversation scripts shaped around your company's questions and services.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>Configured for routine enquiries, scheduling requests, and call triage.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                      <span>Clear escalation to your team when human attention is needed.</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/contact?product=voice-agent"
                    className="btn-primary px-6 py-3.5 text-sm group"
                  >
                    <span>Enquire About Voice Agent</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  </Link>

                  <a
                    href="https://voice-agent-saas-web.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-6 py-3.5 text-sm"
                  >
                    <span>Preview prototype</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Short Enquiry CTA */}
        <section className="bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] py-14 md:py-20 border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center">
            <div className="max-w-2xl mx-auto space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                Have a specific product or workflow need?
              </h2>
              <p className="text-sm sm:text-base text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                Whether you want to discuss our upcoming Sales or Voice Agent or need custom software built around your team, start a conversation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
                <Link to="/contact" className="w-full sm:w-auto btn-primary px-6 py-3 text-sm group">
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                </Link>
                <a
                  href={siteConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto btn-secondary px-6 py-3 text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Products;
