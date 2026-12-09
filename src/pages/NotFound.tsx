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

      <main className="min-h-[70vh] flex items-center justify-center bg-[#FAF8F3] dark:bg-[#14182A] py-16 px-5 text-[#202640] dark:text-[#FAF8F3] transition-colors duration-200">
        <div className="max-w-md w-full bg-[#FFFFFF] dark:bg-[#1E253C] rounded-2xl p-8 border border-[#D6DDEA] dark:border-[#313C59] shadow-card text-center space-y-4">
          <span className="text-4xl font-extrabold font-mono text-[#3D429D] dark:text-[#C8CBFF] block">
            404
          </span>
          <h1 className="text-2xl font-bold text-[#202640] dark:text-[#FAF8F3] font-sans tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
            The page you requested at{" "}
            <code className="px-1.5 py-0.5 bg-[#E4EFFA] dark:bg-[#1A2036] rounded text-xs font-mono text-[#202640] dark:text-[#FAF8F3] border border-[#D6DDEA] dark:border-[#313C59]">
              {location.pathname}
            </code>{" "}
            does not exist or has been relocated.
          </p>

          <div className="pt-4 border-t border-[#D6DDEA] dark:border-[#313C59] space-y-2">
            <Link to="/" className="w-full btn-primary px-4 py-2.5 text-xs">
              <Home className="w-3.5 h-3.5" />
              <span>Return to Homepage</span>
            </Link>
            <div className="flex gap-2">
              <Link to="/services" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Compass className="w-3.5 h-3.5 text-[#3D429D] dark:text-[#C8CBFF]" />
                <span>Services</span>
              </Link>
              <Link to="/contact" className="flex-1 btn-secondary px-3 py-2 text-xs">
                <Phone className="w-3.5 h-3.5 text-[#3D429D] dark:text-[#C8CBFF]" />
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
