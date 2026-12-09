import React from "react";
import { Link } from "react-router-dom";
import logoLight from "@/assets/brand/databuks-logo-light.png";
import { siteConfig } from "@/config/siteConfig";
import { MapPin, Mail, Phone, ArrowUpRight, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B1513] text-[#F5F2E9] border-t border-[#2F4940] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#2F4940]">
          {/* Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              to="/"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1513]"
              aria-label="DataBuks Home"
            >
              <img
                src={logoLight}
                alt="DataBuks"
                className="w-[170px] sm:w-[185px] h-auto object-contain"
                width="185"
                height="46"
              />
            </Link>
            <p className="text-[#B1C7BE] text-sm leading-relaxed max-w-sm">
              We build websites, custom software, and AI-powered workflows for businesses and founders worldwide.
            </p>
            <div className="space-y-2 text-xs text-[#B1C7BE] pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B3F5DA] shrink-0" />
                <span>{siteConfig.brand.addressSummary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B3F5DA] shrink-0" />
                <span>{siteConfig.brand.phoneDisplay} ({siteConfig.brand.supportedLanguages})</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B3F5DA] shrink-0" />
                <span>{siteConfig.brand.email}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B3F5DA]">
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
                    className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  <span>Products</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[#12221E] text-[#B3F5DA] border border-[#2F4940] rounded font-semibold">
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
                    className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B3F5DA]">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/services/website-development"
                  className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/app-software-development"
                  className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  Apps & Custom Software
                </Link>
              </li>
              <li>
                <Link
                  to="/services/business-automation"
                  className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  Automation & Integrations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-agents"
                  className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  AI Agents & RAG Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-solutions"
                  className="text-[#B1C7BE] hover:text-[#B3F5DA] transition-colors duration-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  Custom AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-[#B3F5DA] hover:underline transition-colors duration-200 inline-flex items-center gap-1 text-xs font-semibold pt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA] rounded"
                >
                  All services overview <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Conversation & Approach */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B3F5DA]">
              Start a Conversation
            </h3>
            <p className="text-xs text-[#B1C7BE] leading-relaxed">
              Every project begins with a practical discussion about your goals and requirements.
            </p>
            <div className="space-y-2.5 pt-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 font-semibold bg-[#B3F5DA] hover:bg-[#9CECD0] text-[#0B1513] px-4 py-2.5 text-xs rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA]"
              >
                <span>Discuss Your Project</span>
              </Link>
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 font-semibold text-[#F5F2E9] bg-[#12221E] hover:bg-[#182E28] border border-[#2F4940] hover:border-[#B3F5DA] px-4 py-2.5 text-xs rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3F5DA]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B3F5DA]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Operating Standards */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B3F5DA]">
              Our Approach
            </h3>
            <ul className="space-y-2 text-xs text-[#B1C7BE]">
              <li>• Clear written milestones</li>
              <li>• Direct developer communication</li>
              <li>• Full source code handover</li>
              <li>• English & Hindi support</li>
              <li>• Reliable cloud hosting setup</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B1C7BE]">
          <div>
            © {new Date().getFullYear()} {siteConfig.brand.legalName}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy" className="hover:text-[#B3F5DA] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#B3F5DA] transition-colors">
              Contact
            </Link>
            <span className="text-[#2F4940]">|</span>
            <span>Based in {siteConfig.brand.city}, India. Working worldwide.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
