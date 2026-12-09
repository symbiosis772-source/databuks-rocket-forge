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

      <main className="min-h-screen bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] transition-colors duration-200">
        {/* 1. Page Header */}
        <section className="bg-[#EDF1FC] dark:bg-[#10172A] border-b border-[#D9E1F1] dark:border-[#2B3853] py-16 md:py-24 relative overflow-hidden transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>In-House Products</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                Products by DataBuks
              </h1>

              <p className="text-lg sm:text-xl text-[#52617B] dark:text-[#B6C2D9] leading-relaxed pt-1">
                We’re developing our own AI products alongside our client services. Explore what’s coming next.
              </p>
            </RevealGroup>
          </div>
        </section>

        {/* 2. Product 1: Sales Agent */}
        <section
          id="sales-agent"
          className="py-16 md:py-24 border-b border-[#D9E1F1] dark:border-[#2B3853] bg-[#F7F9FF] dark:bg-[#080C18] transition-colors duration-200"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#5146E5]/10 dark:bg-[#635BFF]/20 border border-[#5146E5]/30 dark:border-[#635BFF]/40 text-[#5146E5] dark:text-[#62DDEB] text-xs font-bold uppercase tracking-wider">
                    Coming soon
                  </span>
                  <span className="text-xs font-mono text-[#52617B] dark:text-[#B6C2D9]">
                    Product 01
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                    Sales Agent
                  </h2>
                  <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    An upcoming sales-agent product from DataBuks. Contact us to discuss your sales workflow and learn more about the product being developed.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] space-y-3 shadow-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
                    Planned Workflow Focus
                  </span>
                  <ul className="space-y-2.5 text-sm text-[#15203A] dark:text-[#F4F7FF]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
                      <span>Guides visitors with relevant questions around what your business offers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
                      <span>Collects useful enquiry context before handing off to your team.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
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
                    className="btn-secondary px-6 py-3.5 text-sm bg-[#FFFFFF]/70 dark:bg-[#151E33]/70"
                  >
                    <span>Preview prototype</span>
                    <ExternalLink className="w-4 h-4 text-[#52617B] dark:text-[#B6C2D9]" />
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
          className="py-16 md:py-24 border-b border-[#D9E1F1] dark:border-[#2B3853] bg-[#EDF1FC] dark:bg-[#10172A] transition-colors duration-200"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 w-full">
                <VoiceAgentProductAnimation />
              </div>

              <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#5146E5]/10 dark:bg-[#635BFF]/20 border border-[#5146E5]/30 dark:border-[#635BFF]/40 text-[#5146E5] dark:text-[#62DDEB] text-xs font-bold uppercase tracking-wider">
                    Coming soon
                  </span>
                  <span className="text-xs font-mono text-[#52617B] dark:text-[#B6C2D9]">
                    Product 02
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                    Customizable Voice Agent
                  </h2>
                  <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    A customizable voice-agent product being developed around business-specific conversations and workflows. Talk to us about your requirements and the available customisation.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] space-y-3 shadow-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
                    Customisation Focus
                  </span>
                  <ul className="space-y-2.5 text-sm text-[#15203A] dark:text-[#F4F7FF]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
                      <span>Conversation scripts shaped around your company's questions and services.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
                      <span>Configured for routine enquiries, scheduling requests, and call triage.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0 mt-0.5" />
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
                    className="btn-secondary px-6 py-3.5 text-sm bg-[#FFFFFF]/80 dark:bg-[#151E33]"
                  >
                    <span>Preview prototype</span>
                    <ExternalLink className="w-4 h-4 text-[#52617B] dark:text-[#B6C2D9]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Short Enquiry CTA */}
        <section className="bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] py-14 md:py-20 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 text-center">
            <div className="max-w-2xl mx-auto space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                Have a specific product or workflow need?
              </h2>
              <p className="text-sm sm:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                Whether you want to discuss our upcoming Sales or Voice Agent or need custom software built around your team, start a conversation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto btn-primary px-6 py-3 text-sm group"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                </Link>
                <a
                  href={siteConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto btn-secondary px-6 py-3 text-sm bg-[#FFFFFF]/70 dark:bg-[#151E33]/70"
                >
                  <MessageSquare className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB]" />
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
