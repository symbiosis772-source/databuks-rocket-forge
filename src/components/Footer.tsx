import React from "react";
import { Link } from "react-router-dom";
import logoDark from "@/assets/brand/databuks-logo.png";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

export const Footer: React.FC = () => {
  const { openInquiry } = useInquiry();

  return (
    <footer className="bg-[#F4F5F7] border-t border-[#E4E4E7] text-[#0F172A]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E4E4E7]">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block focus-ring rounded-lg">
              <img
                src={logoDark}
                alt="DataBuks"
                className="w-[155px] h-auto object-contain"
                width="155"
                height="40"
              />
            </Link>
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              DataBuks builds websites, custom software applications, automation workflows, and AI systems for businesses worldwide.
            </p>
            <button
              type="button"
              onClick={() => openInquiry("Web Platforms")}
              className="btn-primary px-5 py-2.5 text-xs font-semibold"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#0F172A]">
              <li>
                <Link to="/services/website-development" className="hover:text-[#2563EB] transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services/app-software-development" className="hover:text-[#2563EB] transition-colors">
                  Apps &amp; Custom Software
                </Link>
              </li>
              <li>
                <Link to="/services/business-automation" className="hover:text-[#2563EB] transition-colors">
                  Automation &amp; Integrations
                </Link>
              </li>
              <li>
                <Link to="/services/ai-agents" className="hover:text-[#2563EB] transition-colors">
                  AI Agents &amp; RAG
                </Link>
              </li>
              <li>
                <Link to="/ai-solutions" className="hover:text-[#2563EB] transition-colors">
                  AI Solutions Catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#0F172A]">
              <li>
                <Link to="/portfolio" className="hover:text-[#2563EB] transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#2563EB] transition-colors inline-flex items-center gap-1.5">
                  <span>Products</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE]">
                    NEW
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#2563EB] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#2563EB] transition-colors">
                  Pricing Approach
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#2563EB] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
              Contact Studio
            </h3>
            <div className="space-y-2.5 text-sm text-[#475569]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span>{siteConfig.brand.addressSummary}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a href={`mailto:${siteConfig.brand.email}`} className="text-[#0F172A] hover:text-[#2563EB] font-medium">
                  {siteConfig.brand.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a
                  href={siteConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F172A] hover:text-[#2563EB] font-medium"
                >
                  {siteConfig.brand.phoneDisplay} (WhatsApp)
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <p>© {new Date().getFullYear()} {siteConfig.brand.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[#2563EB] transition-colors">
              Privacy Policy
            </Link>
            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2563EB] transition-colors font-medium"
            >
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
