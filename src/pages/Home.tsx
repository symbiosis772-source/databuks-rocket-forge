import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SEO from "@/components/SEO";
import HomeHero from "@/components/home/HomeHero";
import HomeServices from "@/components/home/HomeServices";
import HomeAiSection from "@/components/home/HomeAiSection";
import HomeProductsSection from "@/components/home/HomeProductsSection";
import WorkInvitation from "@/components/home/WorkInvitation";
import ProcessSection from "@/components/home/ProcessSection";
import FaqSection from "@/components/home/FaqSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === "#products") {
      navigate("/products", { replace: true });
    }
  }, [location.hash, navigate]);

  return (
    <div className="pb-6">
      <SEO
        title="DataBuks — Websites, Apps & AI Workflows For Your Business"
        description="DataBuks builds websites, custom software and AI workflows for businesses worldwide. Based in Nagpur, India. Working worldwide."
        path="/"
      />
      <HomeHero />
      <HomeServices />
      <HomeAiSection />
      <HomeProductsSection />
      <WorkInvitation />
      <ProcessSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
};

export default Home;
