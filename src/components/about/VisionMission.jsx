
import { motion } from "framer-motion";
import { Eye, Target, Heart } from "lucide-react";

const items = [
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To create thoughtfully designed spaces that inspire better living and contribute to sustainable communities.",
  },
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To deliver quality-driven developments through transparency, customer focus and responsible execution.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Trust, integrity, quality and long-term relationships form the foundation of everything we do.",
  },
];

const VisionMission = () => {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-28 px-5 sm:px-8">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#C6A15B]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">

          <p
            data-reveal
            className="text-[#C6A15B] uppercase tracking-[0.3em] text-[10px] sm:text-xs font-semibold mb-5"
          >
            What Drives Us
          </p>

          <h2
            data-reveal
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5F1E8]"
          >
            Our Purpose &
            <span className="font-semibold text-[#C6A15B]"> Beliefs</span>
          </h2>

          <p
            data-reveal
            className="text-gray-400 text-sm sm:text-base mt-5 leading-7"
          >
            The principles that guide our vision and
            define everything we stand for.
          </p>

          <div
            data-reveal
            className="w-16 h-[2px] bg-[#C6A15B] mx-auto mt-7"
          />
        </div>

        {/* Vision Mission Values Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                data-reveal="up"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                className="group relative bg-[#111111] p-7 sm:p-9 lg:p-10 border border-white/10 hover:border-[#C6A15B]/50 hover:-translate-y-2 transition-all duration-500"
              >

                {/* Top Gold Accent */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#C6A15B] group-hover:w-full transition-all duration-500" />

                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-[#C6A15B] flex items-center justify-center mb-7 group-hover:bg-[#C6A15B] group-hover:text-black transition-all duration-500">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F1E8] mb-4 group-hover:text-[#C6A15B] transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm sm:text-base leading-7">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="w-10 h-[2px] bg-[#C6A15B]/50 mt-7 group-hover:w-16 transition-all duration-500" />

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default VisionMission;
