
import { useEffect, useState } from "react";
import api from "../utils/axios";

const Hero = () => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await api.get("/api/public/getprojects");
        const properties = response.data?.data || [];

        if (properties.length > 0) {
          setProperty(properties[0]);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch property:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, []);

  const features = [
    {
      title: "Premium Property",
      subtitle: "Thoughtfully designed",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      ),
    },
    {
      title: "Trusted & Transparent",
      subtitle: "Clear property dealings",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Expert Guidance",
      subtitle: "With you at every step",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m11 17 2 2a2 2 0 0 0 3 0l5-5" />
          <path d="m2 12 5-5 5 1 5 5a2 2 0 0 1-3 3l-3-3" />
          <path d="m2 12 5 5" />
          <path d="m16 7 2-2 4 4-2 2" />
        </svg>
      ),
    },
    {
      title: "Prime Location",
      subtitle: "A place worth living",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      ),
    },
  ];

  const backgroundImage = property?.propertyThumbnail?.url;

  const fallbackImage =
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85";

  const heroImage = backgroundImage || fallbackImage;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#0B0B0B] text-white"
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-[#15130F]">

        {/* Blurred Background */}
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
        />

        {/* Main Image - Complete Image Visible */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={heroImage}
            alt={property?.propertyName || "Green Field property"}
            fetchPriority="high"
            className="h-full w-full object-contain object-center"
          />
        </div>

        {/* Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/70 to-[#0B0B0B]/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/25" />
      </div>

      {/* Hero Content */}
      <div className="mx-auto flex min-h-[760px] max-w-7xl items-center px-5 pb-64 pt-24 sm:min-h-[750px] sm:px-8 sm:pb-52 lg:min-h-[780px] lg:px-12 lg:pb-48 lg:pt-28">

        <div className="max-w-3xl">

          {/* Badge */}
          <div
            data-reveal
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#C5A15A]/40 bg-black/40 px-4 py-2.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#C5A15A]" />

            <span className="text-xs font-medium tracking-[0.15em] text-[#D5B46A] sm:text-sm">
              {loading
                ? "DISCOVER YOUR NEXT ADDRESS"
                : property?.status === "Available"
                  ? "PROPERTY AVAILABLE"
                  : "WELCOME TO GREEN FIELD"}
            </span>
          </div>

          {/* Heading */}
          <h1
            data-reveal
            className="font-serif text-5xl font-medium leading-[1.08] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl md:text-7xl lg:text-[84px]"
          >
            {loading ? (
              <>
                Discover Your
                <br />
                Dream Space
              </>
            ) : property ? (
              <>
                Welcome to
                <br />
                <span className="italic text-[#C5A15A]">
                  {property.propertyName}.
                </span>
              </>
            ) : (
              <>
                Find Your
                <br />
                <span className="italic text-[#C5A15A]">
                  Dream Property.
                </span>
              </>
            )}
          </h1>

          {/* Description */}
          <p
            data-reveal
            className="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8"
          >
            {property
              ? `${property.propertyLocation} — Discover a space designed for your future.`
              : "Discover a thoughtfully designed property with the right location and a place to call your own."}
          </p>

          {/* Property Highlights */}
          {property && (
            <div data-reveal className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-[#C5A15A]/40 bg-black/40 px-5 py-2.5 text-sm font-medium text-[#E8D39B] backdrop-blur-md">
                {property.propertySize}
              </span>

              <span className="rounded-full border border-[#C5A15A]/40 bg-black/40 px-5 py-2.5 text-sm font-medium text-[#E8D39B] backdrop-blur-md">
                {property.propertyType}
              </span>
            </div>
          )}

          {/* CTA */}
          <div
            data-reveal
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#gallery"
              className="group inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-[#C5A15A] px-8 py-4 text-sm font-semibold text-[#101010] transition-all duration-300 hover:bg-[#D5B46A] hover:shadow-[0_8px_30px_rgba(197,161,90,0.2)] sm:w-fit"
            >
              Explore Property

              <svg
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#C5A15A]/60 bg-black/20 px-8 py-4 text-sm font-medium text-[#E5D3AA] backdrop-blur-sm transition-all duration-300 hover:border-[#C5A15A] hover:bg-[#C5A15A]/10 sm:w-fit"
            >
              Book a Site Visit
            </a>
          </div>

          {/* Supporting Text */}
          <div data-reveal className="mt-9 flex items-center gap-4">
            <div className="h-px w-12 bg-[#C5A15A]/70" />

            <p className="text-xs tracking-wide text-white/65 sm:text-sm">
              Your future begins with the right address.
            </p>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="absolute bottom-5 left-1/2 z-10 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 sm:bottom-8 sm:w-[calc(100%-4rem)] lg:bottom-10 lg:w-[calc(100%-6rem)]">

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#C5A15A]/25 bg-[#111111]/95 shadow-2xl backdrop-blur-xl md:grid-cols-4">

          {features.map((feature, index) => (
            <div
              data-reveal
              key={feature.title}
              className={`
                flex min-w-0 items-center gap-3 p-3.5
                sm:gap-4 sm:p-5 lg:p-6
                ${index % 2 === 0 ? "border-r border-[#C5A15A]/15" : ""}
                ${index < 2 ? "border-b border-[#C5A15A]/15 md:border-b-0" : ""}
                ${index === 1 ? "md:border-r" : ""}
                ${index === 2 ? "md:border-r md:border-[#C5A15A]/15" : ""}
              `}
            >
              <div className="h-8 w-8 shrink-0 text-[#C5A15A] sm:h-10 sm:w-10">
                {feature.icon}
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-semibold leading-5 text-[#F5F5F5] sm:text-sm lg:text-base">
                  {feature.title}
                </h3>

                <p className="mt-1 text-[10px] leading-4 text-white/50 sm:text-xs lg:text-sm">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Hero;
