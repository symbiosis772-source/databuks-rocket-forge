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

      <main className="min-h-[70vh] flex items-center justify-center bg-[#F5F2E9] dark:bg-[#0B1513] py-16 px-5 text-[#0B1513] dark:text-[#F5F2E9] transition-colors duration-200">
        <div className="max-w-md w-full bg-[#FFFEFA] dark:bg-[#12221E] rounded-2xl p-8 border border-[#D7DFD8] dark:border-[#2F4940] shadow-card text-center space-y-4">
          <span className="text-4xl font-extrabold font-mono text-[#146B58] dark:text-[#B3F5DA] block">
            404
          </span>
          <h1 className="text-2xl font-bold text-[#0B1513] dark:text-[#F5F2E9] font-sans tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
            The page you requested at{" "}
            <code className="px-1.5 py-0.5 bg-[#EDE9DE] dark:bg-[#0E1B18] rounded text-xs font-mono text-[#0B1513] dark:text-[#F5F2E9] border border-[#D7DFD8] dark:border-[#2F4940]">
              {location.pathname}
            </code>{" "}
            does not exist or has been relocated.
          </p>

          <div className="pt-4 border-t border-[#D7DFD8] dark:border-[#2F4940] space-y-2">
            <Link to="/" className="w-full btn-primary px-4 py-2.5 text-xs">
              <Home className="w-3.5 h-3.5" />
              <span>Return to Homepage</span>
            </Link>
            <div className="flex gap-2">
              <Link to="/services" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Compass className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA]" />
                <span>Services</span>
              </Link>
              <Link to="/contact" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Phone className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA]" />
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
