
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CompanyIntro = () => {
  return (
    <section
      id="company-intro"
      className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-28 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Image */}
        <motion.div
          data-reveal="left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200"
              alt="Modern architectural development"
              loading="lazy"
              className="w-full h-[300px] sm:h-[420px] lg:h-[520px] object-cover"
            />

            <div className="absolute inset-0 border border-[#C6A15B]/20 pointer-events-none" />
          </div>

          {/* Floating Badge */}
          <div
            data-reveal="up"
            className="absolute bottom-0 right-0 sm:-right-5 bg-[#C6A15B] text-black p-5 sm:p-8 max-w-[190px] sm:max-w-[240px]"
          >
            <p className="text-2xl sm:text-4xl font-light">
              Beyond
            </p>

            <p className="text-sm sm:text-base font-semibold mt-1">
              Expectations
            </p>

            <p className="text-xs sm:text-sm text-black/70 mt-3 leading-6">
              Creating meaningful spaces for tomorrow.
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          data-reveal="right"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="pt-2 lg:pt-0"
        >
          <p
            data-reveal
            className="text-[#C6A15B] uppercase tracking-[0.25em] text-[10px] sm:text-xs font-semibold mb-5"
          >
            Who We Are
          </p>

          <h2
            data-reveal
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5F1E8] leading-tight"
          >
            More Than Properties,
            <span className="block font-semibold mt-1 text-[#C6A15B]">
              We Create Possibilities.
            </span>
          </h2>

          <div
            data-reveal
            className="w-16 h-[2px] bg-[#C6A15B] my-7 sm:my-9"
          />

          <p
            data-reveal
            className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8"
          >
            At Green Field, we believe that a property
            is more than just land or construction.
            It is the foundation of dreams, opportunities
            and a better tomorrow.
          </p>

          <p
            data-reveal
            className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-5"
          >
            Our approach focuses on thoughtful
            development, quality, transparency and
            building lasting relationships with our
            customers.
          </p>

          <a
            data-reveal
            href="/projects"
            className="inline-flex items-center gap-3 mt-8 text-[#C6A15B] font-semibold text-sm sm:text-base group hover:text-[#E0C58E] transition-colors duration-300"
          >
            Explore Our Projects

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default CompanyIntro;
