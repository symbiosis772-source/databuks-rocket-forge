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

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname, location.hash]);

  // Click outside to close dropdown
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
        ? "text-[#15203A] dark:text-[#F4F7FF] font-semibold bg-[#EDF1FC] dark:bg-[#151E33]"
        : "text-[#52617B] hover:text-[#15203A] hover:bg-[#EDF1FC]/75 dark:text-[#B6C2D9] dark:hover:text-[#F4F7FF] dark:hover:bg-[#151E33]/75"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 border-b border-[#D9E1F1] dark:border-[#2B3853] ${
        isScrolled
          ? "bg-[#F7F9FF]/92 dark:bg-[#080C18]/92 backdrop-blur-md shadow-subtle"
          : "bg-[#F7F9FF] dark:bg-[#080C18]"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 h-[74px] md:h-[86px] flex items-center justify-between gap-3">
        {/* Brand Logo - Theme-Aware */}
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

        {/* Desktop Navigation: Home | Services | AI Solutions | Products | Work | About */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 whitespace-nowrap" aria-label="Main Navigation">
          <Link
            to="/"
            className={navLinkClass(isHomeActive)}
            aria-current={isHomeActive ? "page" : undefined}
          >
            Home
            {isHomeActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#5146E5] dark:bg-[#62DDEB] rounded-full" />
            )}
          </Link>

          {/* Services with Dropdown */}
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
                    ? "rotate-180 text-[#5146E5] dark:text-[#62DDEB]"
                    : "text-[#52617B] dark:text-[#B6C2D9]"
                }`}
              />
              {isServicesActive && (
                <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#5146E5] dark:bg-[#62DDEB] rounded-full" />
              )}
            </button>

            {/* Dropdown Panel */}
            {servicesDropdownOpen && (
              <div
                className="absolute top-full left-0 w-80 lg:w-96 bg-[#FFFFFF] dark:bg-[#151E33] rounded-xl shadow-dropdown border border-[#D9E1F1] dark:border-[#2B3853] py-3 px-2 mt-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                role="menu"
              >
                <div className="px-3 pb-2 mb-1 border-b border-[#D9E1F1] dark:border-[#2B3853] flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#52617B] dark:text-[#B6C2D9]">
                    Services
                  </span>
                  <Link
                    to="/services"
                    className="text-xs font-semibold text-[#5146E5] dark:text-[#62DDEB] hover:underline inline-flex items-center gap-1 group focus-ring rounded"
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
                      className="block p-2.5 rounded-lg hover:bg-[#EDF1FC] dark:hover:bg-[#10172A] transition-colors duration-150 group focus-ring"
                      role="menuitem"
                    >
                      <div className="text-[14px] font-semibold text-[#15203A] dark:text-[#F4F7FF] group-hover:text-[#5146E5] dark:group-hover:text-[#62DDEB] transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#52617B] dark:text-[#B6C2D9] mt-0.5 leading-relaxed line-clamp-2">
                        {item.description}
                      </div>
                    </Link>
                  ))}
                  <div className="pt-1.5 mt-1.5 border-t border-[#D9E1F1] dark:border-[#2B3853]">
                    <Link
                      to="/ai-solutions"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[#F7F9FF] dark:bg-[#10172A] hover:bg-[#EDF1FC] dark:hover:bg-[#080C18] border border-transparent hover:border-[#5146E5]/30 dark:hover:border-[#635BFF]/40 transition-all duration-150 group focus-ring"
                      role="menuitem"
                    >
                      <div>
                        <div className="text-[13px] font-bold text-[#15203A] dark:text-[#F4F7FF] flex items-center gap-1.5">
                          <span>Custom AI Solutions</span>
                          <span className="px-1.5 py-0.5 text-[10px] uppercase font-semibold bg-[#5146E5]/10 text-[#5146E5] dark:bg-[#635BFF]/20 dark:text-[#62DDEB] rounded">
                            Examples
                          </span>
                        </div>
                        <div className="text-[11px] text-[#52617B] dark:text-[#B6C2D9] mt-0.5">
                          Explore RAG systems, AI agents & automation
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB] group-hover:translate-x-[3px] transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Solutions */}
          <Link
            to="/ai-solutions"
            className={navLinkClass(isAiSolutionsActive)}
            aria-current={isAiSolutionsActive ? "page" : undefined}
          >
            AI Solutions
            {isAiSolutionsActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#5146E5] dark:bg-[#62DDEB] rounded-full" />
            )}
          </Link>

          {/* Products */}
          <Link
            to="/products"
            className={`inline-flex items-center gap-1.5 ${navLinkClass(isProductsActive)}`}
            aria-current={isProductsActive ? "page" : undefined}
          >
            <span>Products</span>
            <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[#5146E5]/10 text-[#5146E5] dark:bg-[#635BFF]/25 dark:text-[#62DDEB] rounded-full">
              Soon
            </span>
            {isProductsActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#5146E5] dark:bg-[#62DDEB] rounded-full" />
            )}
          </Link>

          {/* Work */}
          <Link
            to="/portfolio"
            className={navLinkClass(isWorkActive)}
            aria-current={isWorkActive ? "page" : undefined}
          >
            Work
            {isWorkActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#5146E5] dark:bg-[#62DDEB] rounded-full" />
            )}
          </Link>

          {/* About */}
          <Link
            to="/about"
            className={navLinkClass(isAboutActive)}
            aria-current={isAboutActive ? "page" : undefined}
          >
            About
            {isAboutActive && (
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#5146E5] dark:bg-[#62DDEB] rounded-full" />
            )}
          </Link>
        </nav>

        {/* Right CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#FFFFFF] dark:bg-[#151E33] text-[#15203A] dark:text-[#F4F7FF] hover:bg-[#EDF1FC] dark:hover:bg-[#10172A] hover:border-[#5146E5]/40 dark:hover:border-[#635BFF]/50 transition-colors duration-200 focus-ring shrink-0"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#62DDEB]" />
            ) : (
              <Moon className="w-4 h-4 text-[#5146E5]" />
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
            className="p-2 rounded-lg border border-[#D9E1F1] dark:border-[#2B3853] bg-[#FFFFFF] dark:bg-[#151E33] text-[#15203A] dark:text-[#F4F7FF] hover:bg-[#EDF1FC] dark:hover:bg-[#10172A] focus-ring"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#62DDEB]" />
            ) : (
              <Moon className="w-4 h-4 text-[#5146E5]" />
            )}
          </button>

          <Link
            to="/contact"
            className="btn-primary px-3 py-1.5 text-xs"
          >
            Enquire
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#15203A] dark:text-[#F4F7FF] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33] rounded-lg focus-ring shrink-0"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D9E1F1] dark:border-[#2B3853] bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] px-5 py-6 space-y-5 animate-in slide-in-from-top-2 duration-150 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="space-y-1.5">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isHomeActive
                  ? "text-[#5146E5] dark:text-[#62DDEB] bg-[#EDF1FC] dark:bg-[#151E33]"
                  : "text-[#52617B] dark:text-[#B6C2D9] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33]"
              }`}
              aria-current={isHomeActive ? "page" : undefined}
            >
              Home
            </Link>

            <div className="pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#52617B] dark:text-[#B6C2D9] px-3 mb-1.5">
                Services
              </div>
              <div className="space-y-1 pl-2">
                {services.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 px-3 text-sm font-medium text-[#15203A] dark:text-[#F4F7FF] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33] rounded-md"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1 py-1.5 px-3 text-xs font-semibold text-[#5146E5] dark:text-[#62DDEB] hover:underline"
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
                  ? "text-[#5146E5] dark:text-[#62DDEB] bg-[#EDF1FC] dark:bg-[#151E33]"
                  : "text-[#52617B] dark:text-[#B6C2D9] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33]"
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
                  ? "text-[#5146E5] dark:text-[#62DDEB] bg-[#EDF1FC] dark:bg-[#151E33]"
                  : "text-[#52617B] dark:text-[#B6C2D9] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33]"
              }`}
              aria-current={isProductsActive ? "page" : undefined}
            >
              <span>Products</span>
              <span className="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider bg-[#5146E5]/10 text-[#5146E5] dark:bg-[#635BFF]/25 dark:text-[#62DDEB] rounded-full">
                Coming soon
              </span>
            </Link>

            <Link
              to="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
                isWorkActive
                  ? "text-[#5146E5] dark:text-[#62DDEB] bg-[#EDF1FC] dark:bg-[#151E33]"
                  : "text-[#52617B] dark:text-[#B6C2D9] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33]"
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
                  ? "text-[#5146E5] dark:text-[#62DDEB] bg-[#EDF1FC] dark:bg-[#151E33]"
                  : "text-[#52617B] dark:text-[#B6C2D9] hover:bg-[#EDF1FC] dark:hover:bg-[#151E33]"
              }`}
              aria-current={isAboutActive ? "page" : undefined}
            >
              About DataBuks
            </Link>
          </div>

          <div className="pt-4 border-t border-[#D9E1F1] dark:border-[#2B3853] space-y-3">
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
