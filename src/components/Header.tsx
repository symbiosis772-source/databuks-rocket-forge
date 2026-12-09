import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logoLight from "@/assets/brand/databuks-logo-light.png";
import logoDark from "@/assets/brand/databuks-logo.png";
import { ChevronDown, Menu, X, ArrowRight, Sun, Moon } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useTheme } from "@/context/ThemeContext";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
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
    `px-2.5 xl:px-3 py-2 text-[14px] xl:text-[15px] font-medium rounded-lg transition-[color,background-color] duration-200 relative focus-ring whitespace-nowrap ${
      active
        ? "text-[#70283D] dark:text-[#FFF5EE] font-semibold bg-[#F1E2D6] dark:bg-[#2D2025]"
        : "text-[#705D60] hover:text-[#70283D] hover:bg-[#F1E2D6]/75 dark:text-[#D1BDBF] dark:hover:text-[#FFF5EE] dark:hover:bg-[#2D2025]/75"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 border-b border-[#DDC7C1] dark:border-[#50363F] ${
        isScrolled
          ? "bg-[#FBF3EB]/95 dark:bg-[#191214]/95 backdrop-blur-md shadow-subtle"
          : "bg-[#FBF3EB] dark:bg-[#191214]"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 h-[74px] md:h-[86px] flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 group py-1 rounded-lg focus-ring"
          aria-label="DataBuks Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src={logoDark}
            alt="DataBuks"
            className="w-[140px] sm:w-[155px] lg:w-[165px] xl:w-[190px] h-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] dark:hidden"
            width="190"
            height="48"
          />
          <img
            src={logoLight}
            alt="DataBuks"
            className="w-[140px] sm:w-[155px] lg:w-[165px] xl:w-[190px] h-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] hidden dark:block"
            width="190"
            height="48"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 whitespace-nowrap" aria-label="Main Navigation">
          <Link
            to="/"
            className={navLinkClass(isHomeActive)}
            aria-current={isHomeActive ? "page" : undefined}
          >
            Home
            {isHomeActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#70283D] dark:bg-[#D6A0AB] rounded-full" />
            )}
          </Link>

          {/* Services Dropdown */}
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
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesDropdownOpen
                    ? "rotate-180 text-[#70283D] dark:text-[#D6A0AB]"
                    : "text-[#705D60] dark:text-[#D1BDBF]"
                }`}
              />
              {isServicesActive && (
                <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#70283D] dark:bg-[#D6A0AB] rounded-full" />
              )}
            </button>

            {servicesDropdownOpen && (
              <div
                className="absolute top-full left-0 w-80 lg:w-96 bg-[#FFFCF8] dark:bg-[#2D2025] rounded-xl shadow-dropdown border border-[#DDC7C1] dark:border-[#50363F] py-3 px-2 mt-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                role="menu"
              >
                <div className="px-3 pb-2 mb-1 border-b border-[#DDC7C1] dark:border-[#50363F] flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#705D60] dark:text-[#D1BDBF]">
                    Services
                  </span>
                  <Link
                    to="/services"
                    className="text-xs font-semibold text-[#70283D] dark:text-[#F0D5C4] hover:underline inline-flex items-center gap-1 group focus-ring rounded"
                  >
                    <span>All Services</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  </Link>
                </div>
                <div className="space-y-1">
                  {services.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block p-2.5 rounded-lg hover:bg-[#F1E2D6] dark:hover:bg-[#24191D] transition-colors duration-150 group focus-ring"
                      role="menuitem"
                    >
                      <div className="text-[14px] font-semibold text-[#302125] dark:text-[#FFF5EE] group-hover:text-[#70283D] dark:group-hover:text-[#F0D5C4] transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#705D60] dark:text-[#D1BDBF] mt-0.5 leading-relaxed line-clamp-2">
                        {item.description}
                      </div>
                    </Link>
                  ))}
                  <div className="pt-1.5 mt-1.5 border-t border-[#DDC7C1] dark:border-[#50363F]">
                    <Link
                      to="/ai-solutions"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[#FBF3EB] dark:bg-[#24191D] hover:bg-[#F1E2D6] dark:hover:bg-[#191214] border border-transparent hover:border-[#70283D]/30 dark:hover:border-[#D6A0AB]/40 transition-all duration-150 group focus-ring"
                      role="menuitem"
                    >
                      <div>
                        <div className="text-[13px] font-bold text-[#70283D] dark:text-[#F0D5C4]">
                          Custom AI Solutions
                        </div>
                        <div className="text-[11px] text-[#705D60] dark:text-[#D1BDBF] mt-0.5">
                          Explore RAG systems, AI agents & automation
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB] group-hover:translate-x-[3px] transition-transform duration-200" />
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
            {isAiSolutionsActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#70283D] dark:bg-[#D6A0AB] rounded-full" />
            )}
          </Link>

          <Link
            to="/products"
            className={`inline-flex items-center gap-1.5 ${navLinkClass(isProductsActive)}`}
            aria-current={isProductsActive ? "page" : undefined}
          >
            <span>Products</span>
            <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[#70283D]/10 text-[#70283D] dark:bg-[#D6A0AB]/20 dark:text-[#F0D5C4] rounded-full">
              Soon
            </span>
            {isProductsActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#70283D] dark:bg-[#D6A0AB] rounded-full" />
            )}
          </Link>

          <Link
            to="/portfolio"
            className={navLinkClass(isWorkActive)}
            aria-current={isWorkActive ? "page" : undefined}
          >
            Work
            {isWorkActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#70283D] dark:bg-[#D6A0AB] rounded-full" />
            )}
          </Link>

          <Link
            to="/about"
            className={navLinkClass(isAboutActive)}
            aria-current={isAboutActive ? "page" : undefined}
          >
            About
            {isAboutActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#70283D] dark:bg-[#D6A0AB] rounded-full" />
            )}
          </Link>
        </nav>

        {/* Right CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-[#DDC7C1] dark:border-[#50363F] bg-[#FFFCF8] dark:bg-[#2D2025] text-[#70283D] dark:text-[#F0D5C4] hover:bg-[#F1E2D6] dark:hover:bg-[#24191D] transition-colors duration-200 focus-ring shrink-0"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#F0D5C4]" />
            ) : (
              <Moon className="w-4 h-4 text-[#70283D]" />
            )}
          </button>

          <Link
            to="/contact"
            className="btn-primary px-4 xl:px-5 py-2.5 text-xs xl:text-sm whitespace-nowrap shrink-0"
          >
            Discuss Your Project
          </Link>
        </div>

        {/* Mobile & Tablet Header Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-[#DDC7C1] dark:border-[#50363F] bg-[#FFFCF8] dark:bg-[#2D2025] text-[#70283D] dark:text-[#F0D5C4] hover:bg-[#F1E2D6] dark:hover:bg-[#24191D] focus-ring"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#F0D5C4]" />
            ) : (
              <Moon className="w-4 h-4 text-[#70283D]" />
            )}
          </button>

          <Link to="/contact" className="btn-primary px-3 py-1.5 text-xs">
            Enquire
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#302125] dark:text-[#FFF5EE] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025] rounded-lg focus-ring shrink-0"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DDC7C1] dark:border-[#50363F] bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] px-5 py-6 space-y-5 animate-in slide-in-from-top-2 duration-150 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="space-y-1.5">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isHomeActive
                  ? "text-[#70283D] dark:text-[#F0D5C4] bg-[#F1E2D6] dark:bg-[#2D2025]"
                  : "text-[#705D60] dark:text-[#D1BDBF] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025]"
              }`}
              aria-current={isHomeActive ? "page" : undefined}
            >
              Home
            </Link>

            <div className="pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#705D60] dark:text-[#D1BDBF] px-3 mb-1.5">
                Services
              </div>
              <div className="space-y-1 pl-2">
                {services.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 px-3 text-sm font-medium text-[#302125] dark:text-[#FFF5EE] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025] rounded-md"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1 py-1.5 px-3 text-xs font-semibold text-[#70283D] dark:text-[#F0D5C4] hover:underline"
                >
                  All services overview <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <Link
              to="/ai-solutions"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isAiSolutionsActive
                  ? "text-[#70283D] dark:text-[#F0D5C4] bg-[#F1E2D6] dark:bg-[#2D2025]"
                  : "text-[#705D60] dark:text-[#D1BDBF] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025]"
              }`}
              aria-current={isAiSolutionsActive ? "page" : undefined}
            >
              AI Solutions
            </Link>

            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isProductsActive
                  ? "text-[#70283D] dark:text-[#F0D5C4] bg-[#F1E2D6] dark:bg-[#2D2025]"
                  : "text-[#705D60] dark:text-[#D1BDBF] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025]"
              }`}
              aria-current={isProductsActive ? "page" : undefined}
            >
              <span>Products</span>
              <span className="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider bg-[#70283D]/10 text-[#70283D] dark:bg-[#D6A0AB]/20 dark:text-[#F0D5C4] rounded-full">
                Coming soon
              </span>
            </Link>

            <Link
              to="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isWorkActive
                  ? "text-[#70283D] dark:text-[#F0D5C4] bg-[#F1E2D6] dark:bg-[#2D2025]"
                  : "text-[#705D60] dark:text-[#D1BDBF] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025]"
              }`}
              aria-current={isWorkActive ? "page" : undefined}
            >
              Work & Case Studies
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isAboutActive
                  ? "text-[#70283D] dark:text-[#F0D5C4] bg-[#F1E2D6] dark:bg-[#2D2025]"
                  : "text-[#705D60] dark:text-[#D1BDBF] hover:bg-[#F1E2D6] dark:hover:bg-[#2D2025]"
              }`}
              aria-current={isAboutActive ? "page" : undefined}
            >
              About DataBuks
            </Link>
          </div>

          <div className="pt-4 border-t border-[#DDC7C1] dark:border-[#50363F] space-y-3">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-primary px-5 py-3 text-sm group"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
            </Link>

            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-secondary px-5 py-3 text-sm"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
