
import React from "react";

import Hero from "../components/Hero";
import FeaturedProjects from "../components/FeaturedProjects";
import FloatingSiteVisit from "../components/FloatingSiteVisit";
import WhyChooseUs from "../components/home/WhyChooseUS";
import Testimonials from "../components/home/Testimonials";
import Awards from "../components/home/Awards";

const Home = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0D0D0B] text-white">

      {/* =================================
          PREMIUM GOLD BACKGROUND
      ================================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

        {/* Base Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#17140E] via-[#0D0D0B] to-[#11110F]" />

        {/* Golden Glow - Top Left */}
        <div className="absolute -left-40 -top-20 h-[450px] w-[450px] rounded-full bg-[#C5A15A]/10 blur-[150px]" />

        {/* Golden Glow - Right */}
        <div className="absolute -right-40 top-[30%] h-[500px] w-[500px] rounded-full bg-[#C5A15A]/10 blur-[160px]" />

        {/* Golden Glow - Bottom */}
        <div className="absolute -bottom-40 left-[25%] h-[450px] w-[450px] rounded-full bg-[#A77D38]/10 blur-[150px]" />

        {/* Subtle Gold Shine */}
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(197,161,90,0.035)_45%,transparent_70%)]" />

        {/* Soft Dark Overlay */}
        <div className="absolute inset-0 bg-black/10" />

      </div>

      {/* =================================
          HOMEPAGE CONTENT
      ================================== */}
      <div className="relative z-10">

        <FloatingSiteVisit />

        <Hero />

        <FeaturedProjects />

        <WhyChooseUs />

        <Awards />

        <Testimonials />

      </div>

    </main>
  );
};

export default Home;
