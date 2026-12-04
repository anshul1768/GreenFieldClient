
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const AboutCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-20 sm:py-24 lg:py-32 px-5 sm:px-8">

      {/* Decorative Gold Circles */}
      <div className="absolute -right-32 -top-32 w-80 h-80 sm:w-[500px] sm:h-[500px] border border-[#C6A15B]/20 rounded-full pointer-events-none" />

      <div className="absolute -right-20 -top-20 w-64 h-64 sm:w-[400px] sm:h-[400px] border border-[#C6A15B]/15 rounded-full pointer-events-none" />

      {/* Subtle Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#C6A15B]/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        data-reveal="up"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto text-center text-white"
      >

        {/* Section Label */}
        <p
          data-reveal
          className="uppercase tracking-[0.3em] text-[#C6A15B] text-[10px] sm:text-xs font-semibold mb-6"
        >
          Your Journey Starts Here
        </p>

        {/* Heading */}
        <h2
          data-reveal
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-[#F5F1E8]"
        >
          Let's Build Something
          <span className="block font-semibold mt-2 text-[#C6A15B]">
            Extraordinary Together.
          </span>
        </h2>

        {/* Description */}
        <p
          data-reveal
          className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 max-w-xl mx-auto mt-7"
        >
          Discover opportunities, explore our developments
          and take the next step towards your future.
        </p>

        {/* CTA Buttons */}
        <div
          data-reveal
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mt-10"
        >

          {/* Contact Button */}
          <a
            href="/contact"
            className="group inline-flex items-center justify-center gap-3 bg-[#C6A15B] text-black px-7 py-4 text-sm sm:text-base font-semibold hover:bg-[#D8B978] transition-all duration-300"
          >
            <MessageCircle size={18} />
            Get In Touch
          </a>

          {/* Projects Button */}
          <a
            href="/projects"
            className="group inline-flex items-center justify-center gap-3 border border-[#C6A15B]/60 text-[#C6A15B] px-7 py-4 text-sm sm:text-base hover:bg-[#C6A15B] hover:text-black transition-all duration-300"
          >
            Explore Projects
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          data-reveal
          initial={{ width: 0 }}
          whileInView={{ width: "70px" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-[2px] bg-[#C6A15B] mx-auto mt-14"
        />

      </motion.div>
    </section>
  );
};

export default AboutCTA;
