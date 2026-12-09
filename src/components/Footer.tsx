import React from "react";
import { Link } from "react-router-dom";
import logoLight from "@/assets/brand/databuks-logo-light.png";
import logoDark from "@/assets/brand/databuks-logo.png";
import { siteConfig } from "@/config/siteConfig";
import { MapPin, Mail, Phone, ArrowUpRight, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#EDF1FC] dark:bg-[#10172A] text-[#15203A] dark:text-[#F4F7FF] border-t border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#D9E1F1] dark:border-[#2B3853]">
          {/* Column 1: Brand & Bio */}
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
            <p className="text-[#52617B] dark:text-[#B6C2D9] text-sm leading-relaxed max-w-sm">
              We build websites, custom software, RAG systems and automated workflows for businesses and founders worldwide.
            </p>
            <div className="space-y-2 text-xs text-[#52617B] dark:text-[#B6C2D9] pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB] shrink-0" />
                <span>{siteConfig.brand.addressSummary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB] shrink-0" />
                <span>{siteConfig.brand.phoneDisplay} ({siteConfig.brand.supportedLanguages})</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB] shrink-0" />
                <span>{siteConfig.brand.email}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-solutions"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors inline-flex items-center gap-1.5 focus-ring rounded"
                >
                  <span>Products</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[#5146E5]/10 text-[#5146E5] dark:bg-[#635BFF]/25 dark:text-[#62DDEB] rounded font-semibold">
                    Soon
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Work & Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  About DataBuks
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Project Scope & Estimates
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/services/website-development"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Websites & E-commerce
                </Link>
              </li>
              <li>
                <Link
                  to="/services/app-software-development"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Apps & Custom Software
                </Link>
              </li>
              <li>
                <Link
                  to="/services/business-automation"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  Automation & Integrations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-agents"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors focus-ring rounded"
                >
                  AI Agents & RAG Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-solutions"
                  className="text-[#52617B] dark:text-[#B6C2D9] hover:text-[#5146E5] dark:hover:text-[#62DDEB] transition-colors font-medium focus-ring rounded"
                >
                  Custom AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-[#5146E5] dark:text-[#62DDEB] hover:underline transition-colors inline-flex items-center gap-1 text-xs font-semibold pt-1 focus-ring rounded"
                >
                  All services overview <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Start a Conversation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
              Start a Conversation
            </h3>
            <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
              Every project begins with a practical discussion about your goals, workflow bottlenecks, and product scope.
            </p>
            <div className="space-y-2.5 pt-2">
              <Link
                to="/contact"
                className="w-full btn-primary px-4 py-2.5 text-xs"
              >
                <span>Discuss Your Project</span>
              </Link>
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-secondary px-4 py-2.5 text-xs bg-[#FFFFFF]/70 dark:bg-[#151E33]/70"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#087C8B] dark:text-[#62DDEB]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 5: Operating Standards */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#15203A] dark:text-[#F4F7FF]">
              Our Approach
            </h3>
            <ul className="space-y-2 text-xs text-[#52617B] dark:text-[#B6C2D9]">
              <li>• Clear written milestones</li>
              <li>• Direct developer communication</li>
              <li>• Full source code handover</li>
              <li>• English & Hindi support</li>
              <li>• Reliable cloud deployment</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52617B] dark:text-[#B6C2D9]">
          <div>
            © {new Date().getFullYear()} {siteConfig.brand.legalName}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy" className="hover:text-[#15203A] dark:hover:text-[#F4F7FF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#15203A] dark:hover:text-[#F4F7FF] transition-colors">
              Contact
            </Link>
            <span className="text-[#D9E1F1] dark:text-[#2B3853]">|</span>
            <span>Based in {siteConfig.brand.city}, India. Working worldwide.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
