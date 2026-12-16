import React from "react";
import { Link } from "react-router-dom";
import logoDark from "@/assets/brand/databuks-logo.png";
import { siteConfig } from "@/config/siteConfig";
import { Paper } from "@/components/ui/paper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";

export const Footer: React.FC = () => {
  return (
    <div className="px-3 sm:px-6 pt-12 pb-6">
      <Paper
        as="footer"
        stock="kraft"
        edge={{ top: "torn" }}
        tilt={false}
        seed="databuks-footer"
        className="mx-auto max-w-6xl px-6 pt-14 pb-8 sm:px-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-8">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-block focus-ring rounded-sm">
              <img
                src={logoDark}
                alt="DataBuks"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-[15px] text-ink-soft leading-relaxed max-w-xs">
              DataBuks builds websites, custom software, and practical AI workflows for businesses worldwide.
            </p>
            <p className="font-type text-xs text-ink-muted">
              Based in Nagpur, India. Working worldwide.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="font-script text-2xl font-bold text-ink">Services</h3>
            <ul className="space-y-2 text-[15px] text-ink-soft">
              <li>
                <Link to="/services/website-development" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services/app-software-development" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  Apps &amp; Custom Software
                </Link>
              </li>
              <li>
                <Link to="/services/business-automation" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  Business Automation
                </Link>
              </li>
              <li>
                <Link to="/services/ai-agents" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  AI Agents &amp; RAG
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio & Products */}
          <div className="space-y-3">
            <h3 className="font-script text-2xl font-bold text-ink">Studio</h3>
            <ul className="space-y-2 text-[15px] text-ink-soft">
              <li>
                <Link to="/ai-solutions" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  AI Solutions Catalogue
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:ll-swipe px-1 py-0.5 inline-flex items-center gap-1.5">
                  <span>Products</span>
                  <Badge tone="sky" size="sm">New</Badge>
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  Pricing &amp; Scoping
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:ll-swipe px-1 py-0.5 inline-block">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h3 className="font-script text-2xl font-bold text-ink">Connect</h3>
            <ul className="space-y-2 text-[15px] text-ink-soft">
              <li>
                <a href={`mailto:${siteConfig.brand.email}`} className="underline underline-offset-4 hover:ll-swipe font-bold text-link">
                  {siteConfig.brand.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.brand.whatsappNumber}`} className="hover:ll-swipe inline-block">
                  {siteConfig.brand.phoneDisplay}
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:ll-swipe inline-block font-bold text-ink">
                  Send Project Enquiry
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:ll-swipe inline-flex items-center gap-1.5"
                >
                  <Icon name="message-circle" size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator variant="stitched" className="my-6" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-[14px] text-ink">
          <p>&copy; {new Date().getFullYear()} {siteConfig.brand.legalName}. Every system built with clear written scope.</p>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon-sm">
              <a href={`mailto:${siteConfig.brand.email}`} aria-label="Email DataBuks">
                <Icon name="mail" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon-sm">
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp DataBuks"
              >
                <Icon name="message-circle" />
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="underline underline-offset-4 hover:ll-swipe">
              Privacy Policy
            </Link>
            <Badge tone="grass">Nagpur, IN • Worldwide</Badge>
          </div>
        </div>
      </Paper>
    </div>
  );
};

export default Footer;
