import React from "react";
import { Link } from "react-router-dom";
import logoLight from "@/assets/brand/databuks-logo-light.png";
import logoDark from "@/assets/brand/databuks-logo.png";
import { siteConfig } from "@/config/siteConfig";
import { MapPin, Mail, Phone, ArrowUpRight, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F1E2D6] dark:bg-[#24191D] text-[#302125] dark:text-[#FFF5EE] border-t border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#DDC7C1] dark:border-[#50363F]">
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
            <p className="text-[#705D60] dark:text-[#D1BDBF] text-sm leading-relaxed max-w-sm">
              We build websites, custom software, and AI-powered workflows for businesses and founders worldwide.
            </p>
            <div className="space-y-2 text-xs text-[#705D60] dark:text-[#D1BDBF] pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
                <span>{siteConfig.brand.addressSummary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
                <span>{siteConfig.brand.phoneDisplay} ({siteConfig.brand.supportedLanguages})</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
                <span>{siteConfig.brand.email}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#F0D5C4]">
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
                    className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors inline-flex items-center gap-1.5 focus-ring rounded"
                >
                  <span>Products</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[#70283D]/10 text-[#70283D] dark:bg-[#D6A0AB]/20 dark:text-[#F0D5C4] rounded font-semibold">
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
                    className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#F0D5C4]">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/services/website-development"
                  className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/app-software-development"
                  className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded"
                >
                  Apps & Custom Software
                </Link>
              </li>
              <li>
                <Link
                  to="/services/business-automation"
                  className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded"
                >
                  Automation & Integrations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-agents"
                  className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded"
                >
                  AI Agents & RAG Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-solutions"
                  className="text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors font-medium focus-ring rounded"
                >
                  Custom AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-[#70283D] dark:text-[#F0D5C4] hover:underline transition-colors inline-flex items-center gap-1 text-xs font-semibold pt-1 focus-ring rounded"
                >
                  All services overview <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Conversation & Approach */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#F0D5C4]">
              Start a Conversation
            </h3>
            <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#F0D5C4]">
              Our Approach
            </h3>
            <ul className="space-y-2 text-xs text-[#705D60] dark:text-[#D1BDBF]">
              <li>• Clear written milestones</li>
              <li>• Direct developer communication</li>
              <li>• Full source code handover</li>
              <li>• English & Hindi support</li>
              <li>• Reliable cloud hosting setup</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#705D60] dark:text-[#D1BDBF]">
          <div>
            © {new Date().getFullYear()} {siteConfig.brand.legalName}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy" className="hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors">
              Contact
            </Link>
            <span className="text-[#DDC7C1] dark:text-[#50363F]">|</span>
            <span>Based in {siteConfig.brand.city}, India. Working worldwide.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
