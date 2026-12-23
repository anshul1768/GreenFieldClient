
import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import api from "../../utils/axios";

// Fallback testimonials
const dummyTestimonials = [
  {
    name: "Client Name",
    location: "Noida, Uttar Pradesh",
    role: "Property Buyer",
    rating: 5,
    review:
      "The team made our property search much easier. Their guidance and professional approach helped us understand every step of the process.",
  },
  {
    name: "Client Name",
    location: "Delhi, India",
    role: "Property Investor",
    rating: 5,
    review:
      "A smooth and transparent experience throughout. The team was supportive, responsive and helped us explore the right opportunities.",
  },
  {
    name: "Client Name",
    location: "Greater Noida, India",
    role: "Home Buyer",
    rating: 5,
    review:
      "What stood out was the attention to detail and personal assistance. The overall experience felt professional and well organised.",
  },
];

// Generate initials
const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "C";
};

// Reusable Testimonial Card
const TestimonialCard = ({ testimonial, index, reveal = false }) => {
  return (
    <article
      {...(reveal ? { "data-reveal": true } : {})}
      key={testimonial._id || index}
      style={reveal ? { transitionDelay: `${index * 150}ms` } : {}}
      className="group relative flex min-w-0 flex-col border border-white/10 bg-[#171714] p-6 transition-all duration-500 hover:border-[#C5A15A]/40 hover:bg-[#1C1A15] sm:p-8"
    >
      {/* Quote Icon */}
      <div className="mb-6 flex items-center justify-between">
        <Quote
          size={34}
          strokeWidth={1.2}
          className="text-[#C5A15A]/70"
        />

        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={13}
              fill={i < Number(testimonial.rating || 0) ? "#C5A15A" : "transparent"}
              stroke="#C5A15A"
            />
          ))}
        </div>
      </div>

      {/* Review */}
      <p className="flex-1 font-serif text-lg leading-8 text-white/80 sm:text-xl">
        “{testimonial.review}”
      </p>

      <div className="my-7 h-px w-full bg-white/10" />

      {/* Client Details */}
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/40 bg-[#C5A15A]/10 font-serif text-lg text-[#C5A15A]">
          {getInitials(testimonial.name)}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">
            {testimonial.name}
          </h3>

          <p className="mt-1 text-xs text-white/40">
            {testimonial.role}
          </p>

          <p className="mt-1 text-xs text-[#C5A15A]/80">
            {testimonial.location}
          </p>
        </div>
      </div>

      {/* Bottom Hover Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C5A15A] transition-all duration-500 group-hover:w-full" />
    </article>
  );
};

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState(dummyTestimonials);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data } = await api.get(
          "/api/public/gettestimonials"
        );

        const fetchedTestimonials = data?.data;

        if (
          Array.isArray(fetchedTestimonials) &&
          fetchedTestimonials.length > 0
        ) {
          setTestimonials(fetchedTestimonials);
        } else {
          setTestimonials(dummyTestimonials);
        }

      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
        setTestimonials(dummyTestimonials);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <section className="relative overflow-hidden px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-12 lg:py-28">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#C5A15A]/10 blur-[110px] sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div data-reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C5A15A] sm:text-xs sm:tracking-[0.4em]">
            Client Experiences
          </p>

          <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Words That
            <span className="ml-2 italic text-[#C5A15A]">
              Matter.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
            Every property journey is unique. Discover the experience
            we strive to create through trust, transparency and care.
          </p>

        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 scrollbar-hide">

            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial._id || index}
                className="min-w-[88%] snap-center"
              >
                <TestimonialCard
                  testimonial={testimonial}
                  index={index}
                />
              </div>
            ))}

          </div>

          <p className="mt-2 text-center text-xs tracking-[0.25em] text-[#C5A15A]/60">
            SWIPE TO EXPLORE →
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial._id || index}
              testimonial={testimonial}
              index={index}
              reveal
            />
          ))}

        </div>

        {/* Bottom Statement */}
        <div
          data-reveal
          className="mt-12 border-t border-white/10 pt-7 text-center sm:mt-16 sm:pt-9"
        >
          <p className="font-serif text-lg italic text-white/60 sm:text-xl">
            Your trust is the foundation of everything we build.
          </p>

          <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#C5A15A]">
            Green Fields Firozabad
          </p>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
