
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="relative min-h-[620px] sm:min-h-[680px] lg:min-h-[85vh] flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=2000')",
        }}
      />

      {/* Luxury Black Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/80" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 text-center text-white py-24">

        {/* Eyebrow */}
        <motion.p
          data-reveal
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#C6A15B] text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.45em] uppercase font-semibold mb-6"
        >
          Discover Green Field
        </motion.p>

        {/* Heading */}
        <motion.h1
          data-reveal
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.15] text-[#F5F1E8]"
        >
          Building Spaces.
          <span className="block font-semibold mt-2 text-[#C6A15B]">
            Creating Legacies.
          </span>
        </motion.h1>

        {/* Gold Divider */}
        <motion.div
          data-reveal
          initial={{ width: 0 }}
          animate={{ width: "70px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-[2px] bg-[#C6A15B] mx-auto mt-7"
        />

        {/* Description */}
        <motion.p
          data-reveal
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="max-w-2xl mx-auto mt-7 text-sm sm:text-base md:text-lg text-gray-200 leading-7 sm:leading-8"
        >
          We believe every space has the power to shape
          a better future. Discover our commitment to
          quality, trust and meaningful development.
        </motion.p>

        {/* CTA */}
        <motion.a
          data-reveal
          href="#company-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="group inline-flex items-center justify-center gap-3 mt-9 sm:mt-11 px-6 sm:px-8 py-4 border border-[#C6A15B] text-[#C6A15B] text-sm sm:text-base hover:bg-[#C6A15B] hover:text-black transition-all duration-300"
        >
          Discover Our Story
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </motion.a>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#company-intro"
        aria-label="Scroll to company introduction"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[#C6A15B] animate-bounce"
      >
        <ArrowDown size={24} />
      </a>

    </section>
  );
};

export default AboutHero;
