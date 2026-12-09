import React from "react";
import { Link } from "react-router-dom";
import logoLight from "@/assets/brand/databuks-logo-light.png";
import logoDark from "@/assets/brand/databuks-logo.png";
import { siteConfig } from "@/config/siteConfig";
import { MapPin, Mail, Phone, ArrowUpRight, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F2E2D6] dark:bg-[#24141C] text-[#2B191F] dark:text-[#FFF1E8] border-t border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#DFCBC5] dark:border-[#65404D]">
          {/* Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block rounded-lg focus-ring" aria-label="DataBuks Home">
              <img
                src={logoDark}
                alt="DataBuks"
                className="w-[170px] sm:w-[185px] h-auto object-contain dark:hidden"
                width="185"
                height="46"
              />
              <img
                src={logoLight}
                alt="DataBuks"
                className="w-[170px] sm:w-[185px] h-auto object-contain hidden dark:block"
                width="185"
                height="46"
              />
            </Link>
            <p className="text-[#665057] dark:text-[#D3B9BF] text-sm leading-relaxed max-w-sm">
              We build websites, custom software, and AI-powered workflows for businesses and founders worldwide.
            </p>
            <div className="space-y-2 text-xs text-[#665057] dark:text-[#D3B9BF] pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
                <span>{siteConfig.brand.addressSummary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
                <span>{siteConfig.brand.phoneDisplay} ({siteConfig.brand.supportedLanguages})</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
                <span>{siteConfig.brand.email}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#FFF1E8]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "Services", to: "/services" },
                { label: "AI Solutions", to: "/ai-solutions" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors focus-ring rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors inline-flex items-center gap-1.5 focus-ring rounded"
                >
                  <span>Products</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[#74243D]/10 text-[#74243D] dark:bg-[#EFBAC6]/20 dark:text-[#FFF1E8] rounded font-semibold">
                    Soon
                  </span>
                </Link>
              </li>
              {[
                { label: "Work & Portfolio", to: "/portfolio" },
                { label: "About DataBuks", to: "/about" },
                { label: "Project Scope & Estimates", to: "/pricing" },
                { label: "Contact Us", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors focus-ring rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#FFF1E8]">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/services/website-development"
                  className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors focus-ring rounded"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/app-software-development"
                  className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors focus-ring rounded"
                >
                  Apps & Custom Software
                </Link>
              </li>
              <li>
                <Link
                  to="/services/business-automation"
                  className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors focus-ring rounded"
                >
                  Automation & Integrations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-agents"
                  className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors focus-ring rounded"
                >
                  AI Agents & RAG Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-solutions"
                  className="text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors font-medium focus-ring rounded"
                >
                  Custom AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-[#74243D] dark:text-[#FFF1E8] hover:underline transition-colors inline-flex items-center gap-1 text-xs font-semibold pt-1 focus-ring rounded"
                >
                  All services overview <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Conversation & Approach */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#FFF1E8]">
              Start a Conversation
            </h3>
            <p className="text-xs text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
              Every project begins with a practical discussion about your goals and requirements.
            </p>
            <div className="space-y-2.5 pt-2">
              <Link to="/contact" className="w-full btn-primary px-4 py-2.5 text-xs">
                <span>Discuss Your Project</span>
              </Link>
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-secondary px-4 py-2.5 text-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Operating Standards */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#FFF1E8]">
              Our Approach
            </h3>
            <ul className="space-y-2 text-xs text-[#665057] dark:text-[#D3B9BF]">
              <li>• Clear written milestones</li>
              <li>• Direct developer communication</li>
              <li>• Full source code handover</li>
              <li>• English & Hindi support</li>
              <li>• Reliable cloud hosting setup</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#665057] dark:text-[#D3B9BF]">
          <div>
            © {new Date().getFullYear()} {siteConfig.brand.legalName}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy" className="hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#74243D] dark:hover:text-[#FFF1E8] transition-colors">
              Contact
            </Link>
            <span className="text-[#DFCBC5] dark:text-[#65404D]">|</span>
            <span>Based in {siteConfig.brand.city}, India. Working worldwide.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
