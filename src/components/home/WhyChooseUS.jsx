
import {
  Building2,
  ShieldCheck,
  MapPin,
  Headset,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Thoughtfully Curated",
    description:
      "Every property is carefully selected to offer quality, comfort and long-term value.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Trust & Transparency",
    description:
      "We believe in clear communication and transparent property dealings at every step.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Prime Locations",
    description:
      "Explore properties in locations selected for convenience, connectivity and potential.",
    icon: MapPin,
  },
  {
    number: "04",
    title: "Dedicated Assistance",
    description:
      "Our team supports you throughout your property journey, from discovery to decision.",
    icon: Headset,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden  px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-12 lg:py-28">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-[#C5A15A]/10 blur-[100px] sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div data-reveal className="mb-10 max-w-3xl sm:mb-14 lg:mb-16">

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C5A15A] sm:text-xs sm:tracking-[0.35em]">
            The Green Field Difference
          </p>

          <h2 className="font-serif text-3xl leading-[1.2] sm:text-4xl md:text-5xl lg:text-6xl">
            More Than Properties.
            <span className="mt-1 block italic text-[#C5A15A]">
              A Better Way to Invest.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:mt-7 sm:text-base sm:leading-8">
            Finding the right property is about more than location.
            It is about trust, thoughtful choices and having the right
            people by your side.
          </p>

        </div>

        {/* Feature Cards */}
        
{/* Feature Cards */}

{/* Mobile Horizontal Carousel */}
<div className="md:hidden -mx-4 px-4">
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 scrollbar-hide">

    {features.map((feature, index) => {
      const Icon = feature.icon;

      return (
        <div
          key={feature.number}
          className="group relative min-w-[85%] snap-center overflow-hidden border border-white/10 bg-[#151512] p-6 transition-all duration-500 hover:border-[#C5A15A]/40 hover:bg-[#1D1B16]"
        >
          {/* Number and Icon */}
          <div className="mb-10 flex items-center justify-between">
            <span className="text-[11px] tracking-[0.2em] text-white/35">
              {feature.number}
            </span>

            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A15A]/25 bg-[#C5A15A]/[0.06]">
              <Icon
                size={21}
                strokeWidth={1.4}
                className="text-[#C5A15A] transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>

          {/* Content */}
          <h3 className="font-serif text-2xl leading-snug text-white transition-colors duration-300 group-hover:text-[#C5A15A]">
            {feature.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/50">
            {feature.description}
          </p>

          {/* Hover Line */}
          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C5A15A] transition-all duration-500 group-hover:w-full" />
        </div>
      );
    })}

  </div>

  <p className="mt-2 text-center text-xs tracking-[0.25em] text-[#C5A15A]/60">
    SWIPE TO EXPLORE →
  </p>
</div>

{/* Desktop Grid */}
<div className="hidden gap-px overflow-hidden border border-white/10 bg-white/10 md:grid md:grid-cols-2 lg:grid-cols-4">

  {features.map((feature, index) => {
    const Icon = feature.icon;

    return (
      <div
        data-reveal
        key={feature.number}
        style={{
          transitionDelay: `${index * 120}ms`,
        }}
        className="group relative min-w-0 overflow-hidden bg-[#151512] p-7 transition-all duration-700 hover:bg-[#1D1B16] lg:min-h-[310px] lg:p-8"
      >
        {/* Number and Icon */}
        <div className="mb-10 flex items-center justify-between lg:mb-12">
          <span className="text-[11px] tracking-[0.2em] text-white/35">
            {feature.number}
          </span>

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A15A]/25 bg-[#C5A15A]/[0.06]">
            <Icon
              size={21}
              strokeWidth={1.4}
              className="text-[#C5A15A] transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Content */}
        <h3 className="font-serif text-2xl leading-snug text-white transition-colors duration-300 group-hover:text-[#C5A15A]">
          {feature.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-white/50">
          {feature.description}
        </p>

        {/* Hover Line */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C5A15A] transition-all duration-500 group-hover:w-full" />
      </div>
    );
  })}

</div>


        {/* Bottom Statement */}
        <div
          data-reveal
          className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pt-8"
        >

          <p className="max-w-md font-serif text-lg italic leading-relaxed text-white/70 sm:text-xl">
            Your aspirations deserve a thoughtful address.
          </p>

          <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A15A] sm:text-xs sm:tracking-[0.25em]">
            Green Field Realty
          </span>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
