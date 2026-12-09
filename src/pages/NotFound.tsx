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

      <main className="min-h-[70vh] flex items-center justify-center bg-[#FBF3EB] dark:bg-[#191214] py-16 px-5 text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        <div className="max-w-md w-full bg-[#FFFCF8] dark:bg-[#2D2025] rounded-2xl p-8 border border-[#DDC7C1] dark:border-[#50363F] shadow-card text-center space-y-4">
          <span className="text-4xl font-extrabold font-mono text-[#70283D] dark:text-[#D6A0AB] block">
            404
          </span>
          <h1 className="text-2xl font-bold text-[#302125] dark:text-[#FFF5EE] font-sans tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
            The page you requested at{" "}
            <code className="px-1.5 py-0.5 bg-[#F1E2D6] dark:bg-[#24191D] rounded text-xs font-mono text-[#302125] dark:text-[#FFF5EE] border border-[#DDC7C1] dark:border-[#50363F]">
              {location.pathname}
            </code>{" "}
            does not exist or has been relocated.
          </p>

          <div className="pt-4 border-t border-[#DDC7C1] dark:border-[#50363F] space-y-2">
            <Link to="/" className="w-full btn-primary px-4 py-2.5 text-xs">
              <Home className="w-3.5 h-3.5" />
              <span>Return to Homepage</span>
            </Link>
            <div className="flex gap-2">
              <Link to="/services" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Compass className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
                <span>Services</span>
              </Link>
              <Link to="/contact" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Phone className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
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
