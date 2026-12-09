import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Home, Compass, Phone } from "lucide-react";

export const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Non-existent route accessed:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Page Not Found — DataBuks</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <main className="min-h-[70vh] flex items-center justify-center bg-[#F7F9FF] dark:bg-[#080C18] py-16 px-5 text-[#15203A] dark:text-[#F4F7FF] transition-colors duration-200">
        <div className="max-w-md w-full bg-[#FFFFFF] dark:bg-[#151E33] rounded-2xl p-8 border border-[#D9E1F1] dark:border-[#2B3853] shadow-card text-center space-y-4">
          <span className="text-4xl font-extrabold font-mono text-[#5146E5] dark:text-[#62DDEB] block">
            404
          </span>
          <h1 className="text-2xl font-bold text-[#15203A] dark:text-[#F4F7FF] font-sans tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
            The page you requested at{" "}
            <code className="px-1.5 py-0.5 bg-[#EDF1FC] dark:bg-[#10172A] rounded text-xs font-mono text-[#15203A] dark:text-[#F4F7FF] border border-[#D9E1F1] dark:border-[#2B3853]">
              {location.pathname}
            </code>{" "}
            does not exist or has been relocated.
          </p>

          <div className="pt-4 border-t border-[#D9E1F1] dark:border-[#2B3853] space-y-2">
            <Link to="/" className="w-full btn-primary px-4 py-2.5 text-xs">
              <Home className="w-3.5 h-3.5" />
              <span>Return to Homepage</span>
            </Link>
            <div className="flex gap-2">
              <Link to="/services" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Compass className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>Services</span>
              </Link>
              <Link to="/contact" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Phone className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
