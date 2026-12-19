
import { useEffect, useState } from "react";
import {
  MapPin,
  ArrowUpRight,
  Sparkles,
  Ruler,
  Building2,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";
import api from "../utils/axios";

const AboutGreenField = () => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProperty = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/api/public/getprojects");

      const properties = data.data || [];

      if (properties.length > 0) {
        setProperty(properties[0]);
      } else {
        setError("Property information is currently unavailable.");
      }
    } catch (err) {
      console.error("Fetch Property Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load property details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B0B0B] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C5A15A]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#C5A15A]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center lg:mb-20">
          <div
            data-reveal
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A15A]/30 bg-[#C5A15A]/[0.06] px-5 py-2 backdrop-blur-md"
          >
            <Sparkles size={14} className="text-[#D5B46A]" />

            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#D5B46A] sm:text-xs">
              DISCOVER GREEN FIELDS
            </span>
          </div>

          <h2
            data-reveal
            className="font-serif text-4xl leading-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl"
          >
            A Place to Call
            <span className="mt-2 block bg-gradient-to-r from-[#C5A15A] via-[#F0DDAA] to-[#C5A15A] bg-clip-text italic text-transparent">
              Your Own.
            </span>
          </h2>

          <p
            data-reveal
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/55 sm:text-base"
          >
            Discover Green Fields — explore the property, its location
            and everything you need to know before taking your next step.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="aspect-[4/3] animate-pulse rounded-3xl bg-white/10" />

            <div className="space-y-5">
              <div className="h-5 w-40 animate-pulse rounded bg-white/10" />
              <div className="h-12 w-3/4 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-full animate-pulse rounded bg-white/10" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
              <div className="h-24 animate-pulse rounded-2xl bg-white/10" />
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            data-reveal
            className="rounded-3xl border border-[#C5A15A]/25 bg-black/30 px-6 py-14 text-center backdrop-blur-xl"
          >
            <Sparkles
              size={32}
              className="mx-auto mb-5 text-[#C5A15A]"
            />

            <h3 className="font-serif text-2xl text-white">
              Unable to Load Property
            </h3>

            <p className="mt-3 text-sm text-white/50">
              {error}
            </p>

            <button
              onClick={fetchProperty}
              className="mt-6 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-7 py-3 text-sm font-semibold text-black transition hover:shadow-[0_0_25px_rgba(197,161,90,0.3)]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Property Content */}
        {!loading && !error && property && (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Left: Property Image */}
            <div
              data-reveal
              className="group relative"
            >
              {/* Image Glow */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#C5A15A]/20 via-transparent to-[#C5A15A]/10 opacity-60 blur-xl transition duration-700 group-hover:opacity-100" />

              {/* Image Container */}
              <div className="relative overflow-hidden rounded-3xl border border-[#C5A15A]/30 bg-[#15130F] shadow-[0_20px_70px_rgba(0,0,0,0.45)]">

                {property.propertyThumbnail?.url ? (
                  <img
                    src={property.propertyThumbnail.url}
                    alt={`${property.propertyName} property`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 sm:aspect-[5/4] lg:aspect-[4/4]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-[#15130F]">
                    <Building2 size={60} className="text-[#C5A15A]" />
                  </div>
                )}

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

                {/* Property Name */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D5B46A]/40 bg-black/50 px-4 py-2 text-xs font-semibold text-[#E8D39B] backdrop-blur-xl">
                    <Sparkles size={13} />
                    Exclusive Property
                  </div>

                  <h3 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
                    {property.propertyName}
                  </h3>

                  <div className="mt-3 flex items-start gap-2 text-sm text-white/75">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#D5B46A]"
                    />
                    <span>{property.propertyLocation}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Property Details */}
            <div className="flex flex-col">

              {/* Label */}
              <div
                data-reveal
                className="mb-5 flex items-center gap-3"
              >
                <div className="h-px w-10 bg-[#C5A15A]" />

                <span className="text-xs font-semibold tracking-[0.25em] text-[#D5B46A]">
                  ABOUT THE PROPERTY
                </span>
              </div>

              {/* Heading */}
              <h3
                data-reveal
                className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl"
              >
                Welcome to{" "}
                <span className="italic text-[#C5A15A]">
                  {property.propertyName}.
                </span>
              </h3>

              {/* Description */}
              <p
                data-reveal
                className="mt-6 text-sm leading-8 text-white/60 sm:text-base"
              >
                Discover {property.propertyName}, a residential property
                located at {property.propertyLocation}. Explore its
                thoughtfully presented spaces, property details and
                location to find out if it is the right choice for you.
              </p>

              {/* Property Highlights */}
              <div
                data-reveal
                className="mt-8 grid grid-cols-2 gap-4"
              >

                {/* Size */}
                <div className="rounded-2xl border border-[#C5A15A]/20 bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#C5A15A]/50 sm:p-5">
                  <Ruler
                    size={22}
                    className="text-[#C5A15A]"
                  />

                  <p className="mt-4 text-[10px] font-medium tracking-[0.15em] text-white/45 sm:text-xs">
                    PROPERTY SIZE
                  </p>

                  <p className="mt-2 text-lg font-semibold text-[#E8D39B] sm:text-xl">
                    {property.propertySize || "On Request"}
                  </p>
                </div>

                {/* Type */}
                <div className="rounded-2xl border border-[#C5A15A]/20 bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#C5A15A]/50 sm:p-5">
                  <Building2
                    size={22}
                    className="text-[#C5A15A]"
                  />

                  <p className="mt-4 text-[10px] font-medium tracking-[0.15em] text-white/45 sm:text-xs">
                    PROPERTY TYPE
                  </p>

                  <p className="mt-2 text-lg font-semibold text-[#E8D39B] sm:text-xl">
                    {property.propertyType || "Residential"}
                  </p>
                </div>

              </div>

              {/* Availability */}
              <div
                data-reveal
                className="mt-5 flex items-center gap-3 rounded-xl border border-[#C5A15A]/20 bg-[#C5A15A]/[0.05] px-5 py-4"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#C5A15A]"
                />

                <div>
                  <p className="text-xs text-white/45">
                    PROPERTY STATUS
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#E8D39B]">
                    {property.status || "Contact for Availability"}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div
                data-reveal
                className="mt-6 flex items-start gap-3"
              >
                <MapPin
                  size={20}
                  className="mt-1 shrink-0 text-[#C5A15A]"
                />

                <div>
                  <p className="text-xs font-semibold tracking-wider text-white/45">
                    PROPERTY LOCATION
                  </p>

                  <p className="mt-2 text-sm leading-6 text-white/75">
                    {property.propertyLocation}
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div
                data-reveal
                className="mt-9 flex flex-col gap-4 sm:flex-row"
              >
                <a
                  href="/gallery"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-7 py-4 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(197,161,90,0.25)]"
                >
                  Explore Gallery

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#C5A15A]/50 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-[#E8D39B] transition-all duration-300 hover:border-[#D5B46A] hover:bg-[#C5A15A]/10"
                >
                  <CalendarDays size={17} />
                  Book a Site Visit
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default AboutGreenField;
