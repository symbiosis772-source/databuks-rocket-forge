import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logoDark from "@/assets/brand/databuks-logo.png";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { openInquiry } = useInquiry();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const services = siteConfig.navigation.find((item) => item.hasDropdown)?.items || [];

  const isHomeActive = location.pathname === "/" || location.pathname === "/home";
  const isServicesActive = location.pathname.startsWith("/services");
  const isAiSolutionsActive = location.pathname === "/ai-solutions";
  const isProductsActive = location.pathname === "/products";
  const isWorkActive = location.pathname.startsWith("/portfolio");
  const isAboutActive = location.pathname === "/about";

  const navLinkClass = (active: boolean) =>
    `px-3 py-1.5 text-[14px] font-medium rounded-full transition-all duration-150 relative focus-ring whitespace-nowrap ${
      active
        ? "text-[#2563EB] bg-[#EFF6FF] font-semibold"
        : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        isScrolled
          ? "bg-white/85 backdrop-blur-xl border-[#E4E4E7] shadow-subtle"
          : "bg-[#FAFAFC]/80 backdrop-blur-md border-[#E4E4E7]/70"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 h-[76px] flex items-center justify-between gap-4">
        {/* Left: DataBuks Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 py-1 rounded-lg focus-ring"
          aria-label="DataBuks Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src={logoDark}
            alt="DataBuks"
            className="w-[140px] sm:w-[155px] lg:w-[168px] h-auto object-contain"
            width="168"
            height="42"
          />
        </Link>

        {/* Center: Clean Horizontal Nav */}
        <nav className="hidden lg:flex items-center gap-1 whitespace-nowrap" aria-label="Main Navigation">
          <Link
            to="/"
            className={navLinkClass(isHomeActive)}
            aria-current={isHomeActive ? "page" : undefined}
          >
            Home
          </Link>

          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              className={`flex items-center gap-1 ${navLinkClass(isServicesActive)}`}
              aria-expanded={servicesDropdownOpen}
              aria-haspopup="true"
              aria-current={isServicesActive ? "page" : undefined}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesDropdownOpen ? "rotate-180 text-[#2563EB]" : "text-[#475569]"
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-[360px] z-50">
                <div className="bg-white border border-[#E4E4E7] rounded-2xl shadow-dropdown p-2.5 space-y-1">
                  {services.map((svc) => (
                    <Link
                      key={svc.path}
                      to={svc.path}
                      className="block p-3 rounded-xl hover:bg-[#EFF6FF] transition-colors group"
                    >
                      <div className="text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                        {svc.name}
                      </div>
                      <div className="text-xs text-[#475569] line-clamp-1 mt-0.5">
                        {svc.description}
                      </div>
                    </Link>
                  ))}
                  <div className="pt-1.5 mt-1.5 border-t border-[#E4E4E7]">
                    <Link
                      to="/services"
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                    >
                      <span>View All Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/ai-solutions"
            className={navLinkClass(isAiSolutionsActive)}
            aria-current={isAiSolutionsActive ? "page" : undefined}
          >
            AI Solutions
          </Link>

          <Link
            to="/products"
            className={`inline-flex items-center gap-1.5 ${navLinkClass(isProductsActive)}`}
            aria-current={isProductsActive ? "page" : undefined}
          >
            <span>Products</span>
            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE]">
              NEW
            </span>
          </Link>

          <Link
            to="/portfolio"
            className={navLinkClass(isWorkActive)}
            aria-current={isWorkActive ? "page" : undefined}
          >
            Work
          </Link>

          <Link
            to="/about"
            className={navLinkClass(isAboutActive)}
            aria-current={isAboutActive ? "page" : undefined}
          >
            About
          </Link>
        </nav>

        {/* Right: High-Contrast Dark Obsidian Pill CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => openInquiry("Web Platforms")}
            className="btn-obsidian px-5 py-2.5 text-[13.5px] group hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => openInquiry("Web Platforms")}
            className="btn-obsidian px-3.5 py-2 text-xs"
          >
            Enquire
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-lg text-[#0F172A] hover:bg-[#F1F5F9] focus-ring"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E4E4E7] px-5 py-5 space-y-4 max-h-[82vh] overflow-y-auto shadow-dropdown">
          <nav className="space-y-1" aria-label="Mobile Navigation">
            <Link to="/" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              Home
            </Link>
            <Link to="/services" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              Services
            </Link>
            <div className="pl-4 space-y-1 border-l border-[#E4E4E7] ml-3 py-1">
              {services.map((s) => (
                <Link key={s.path} to={s.path} className="block py-1.5 text-xs text-[#475569] hover:text-[#2563EB]">
                  {s.name}
                </Link>
              ))}
            </div>
            <Link to="/ai-solutions" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              AI Solutions
            </Link>
            <Link to="/products" className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              <span>Products</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE]">
                NEW
              </span>
            </Link>
            <Link to="/portfolio" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              Work
            </Link>
            <Link to="/about" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              About
            </Link>
            <Link to="/contact" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]">
              Contact Page
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openInquiry("Web Platforms");
            }}
            className="btn-primary w-full py-3 text-sm"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
