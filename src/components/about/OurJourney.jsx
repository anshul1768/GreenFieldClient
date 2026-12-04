
import { motion } from "framer-motion";

const milestones = [
  {
    year: "01",
    title: "Our Beginning",
    description:
      "The beginning of our vision to create meaningful spaces and opportunities.",
  },
  {
    year: "02",
    title: "Growing Forward",
    description:
      "Continuing our journey with a focus on thoughtful development and trust.",
  },
  {
    year: "03",
    title: "Building Relationships",
    description:
      "Strengthening connections through customer-focused experiences.",
  },
  {
    year: "04",
    title: "Looking Ahead",
    description:
      "Moving forward with new ideas and a commitment to better development.",
  },
];

const OurJourney = () => {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-28 px-5 sm:px-8">

      {/* Background Decorative Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#C6A15B]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">

          <p
            data-reveal
            className="text-[#C6A15B] uppercase tracking-[0.3em] text-[10px] sm:text-xs font-semibold mb-5"
          >
            Our Story
          </p>

          <h2
            data-reveal
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5F1E8]"
          >
            A Journey of
            <span className="font-semibold text-[#C6A15B]"> Purpose</span>
          </h2>

          <p
            data-reveal
            className="text-gray-400 text-sm sm:text-base mt-5 leading-7"
          >
            Every step reflects our commitment to
            creating meaningful spaces and stronger relationships.
          </p>

          <div
            data-reveal
            className="w-16 h-[2px] bg-[#C6A15B] mx-auto mt-7"
          />

        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-[21px] left-0 w-full h-px bg-[#C6A15B]/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 lg:gap-8">

            {milestones.map((item, index) => (
              <motion.div
                key={item.year}
                data-reveal="up"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="relative pl-7 lg:pl-0"
              >

                {/* Mobile Timeline Line */}
                {index !== milestones.length - 1 && (
                  <div className="absolute left-0 top-2 bottom-[-36px] w-px bg-[#C6A15B]/30 lg:hidden" />
                )}

                {/* Mobile Timeline Dot */}
                <div className="absolute left-[-5px] top-2 w-[11px] h-[11px] rounded-full bg-[#C6A15B] ring-4 ring-[#C6A15B]/10 lg:hidden" />

                {/* Desktop Timeline Number */}
                <div
                  data-reveal
                  className="hidden lg:flex relative z-10 w-11 h-11 bg-[#C6A15B] text-black items-center justify-center rounded-full mb-9 text-sm font-semibold shadow-[0_0_20px_rgba(198,161,91,0.15)]"
                >
                  {item.year}
                </div>

                {/* Mobile Step Number */}
                <p className="text-[#C6A15B] text-xs font-semibold tracking-widest mb-3 lg:hidden">
                  STEP {item.year}
                </p>

                <h3
                  data-reveal
                  className="text-xl sm:text-2xl font-semibold text-[#F5F1E8] mb-4"
                >
                  {item.title}
                </h3>

                <p
                  data-reveal
                  className="text-gray-400 text-sm leading-7"
                >
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div
                  data-reveal
                  className="w-10 h-[2px] bg-[#C6A15B]/60 mt-6"
                />

              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default OurJourney;
