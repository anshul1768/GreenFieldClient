import { useEffect, useState } from "react";
import {
  Award,
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

const AwardsDetail = () => {
  const navigate = useNavigate();

  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAwards = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/public/getawards");

      setAwards(response.data.data || []);
    } catch (error) {
      console.error("Error fetching awards:", error);
      setError("Unable to load awards. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAwards();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden  text-white">

      {/* =================================
          FULL PAGE FIXED BACKGROUND IMAGE
      ================================== */}
      <div className="fixed inset-0 z-0">
        <img
          src="/awards_image.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Dark Transparent Overlay */}
      <div className="fixed inset-0 z-0 bg-black/65" />

      {/* Premium Gradient Overlay */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#11110F]/60 via-[#11110F]/75 to-[#11110F]/95" />

      {/* Gold Ambient Glow */}
      <div className="pointer-events-none fixed -left-40 top-40 z-0 h-96 w-96 rounded-full bg-[#C5A15A]/10 blur-[140px]" />

      <div className="relative z-10">

        {/* =================================
            HERO SECTION
        ================================== */}
        <section className="relative px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-32 lg:px-12 lg:pb-24">

          <div className="mx-auto max-w-7xl">

            {/* Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="mb-12 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-5 py-2.5 text-sm text-white/80 backdrop-blur-md transition-all duration-300 hover:border-[#C5A15A] hover:text-[#C5A15A]"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="max-w-3xl">

              <div
                data-reveal
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A15A]/40 bg-black/20 px-4 py-2 backdrop-blur-md"
              >
                <Sparkles size={15} className="text-[#C5A15A]" />
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#D6B875]">
                  Recognition & Achievements
                </span>
              </div>

              <h1
                data-reveal
                className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
              >
                A Legacy of{" "}
                <span className="font-semibold text-[#C5A15A]">
                  Excellence.
                </span>
              </h1>

              <p
                data-reveal
                style={{ transitionDelay: "150ms" }}
                className="mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base"
              >
                Every recognition represents our commitment to quality,
                trust, innovation and excellence. These achievements inspire
                us to keep raising the standards of real estate development.
              </p>

              {/* Stats */}
              <div
                data-reveal
                style={{ transitionDelay: "300ms" }}
                className="mt-10 flex flex-wrap gap-10 border-t border-white/20 pt-8"
              >
                <div>
                  <p className="text-3xl font-semibold text-[#C5A15A]">
                    {awards.length.toString().padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">
                    Recognitions
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold text-[#C5A15A]">
                    Quality
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">
                    Our Commitment
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold text-[#C5A15A]">
                    Trust
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">
                    Our Foundation
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =================================
            AWARDS SECTION
        ================================== */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-12">

          <div className="mx-auto max-w-7xl">

            {/* Section Heading */}
            <div data-reveal className="mb-12">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-[#C5A15A]" />
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A15A]">
                  Our Achievements
                </span>
              </div>

              <h2 className="text-3xl font-light sm:text-4xl md:text-5xl">
                Awards &{" "}
                <span className="font-semibold text-[#C5A15A]">
                  Recognition
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/60">
                A glimpse of the milestones and recognitions that reflect
                our journey of excellence.
              </p>
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex min-h-64 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#C5A15A]/20 border-t-[#C5A15A]" />
                  <p className="text-sm tracking-widest text-white/50">
                    LOADING AWARDS...
                  </p>
                </div>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-400/20 bg-black/30 p-8 text-center backdrop-blur-md">
                <p className="text-sm text-red-300">{error}</p>

                <button
                  onClick={fetchAwards}
                  className="mt-5 rounded-full border border-[#C5A15A]/50 px-6 py-2 text-sm text-[#C5A15A] transition hover:bg-[#C5A15A] hover:text-black"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && awards.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-black/25 px-6 py-20 text-center backdrop-blur-md">
                <Award
                  size={42}
                  className="mx-auto mb-5 text-[#C5A15A]/70"
                  strokeWidth={1}
                />

                <h3 className="text-xl font-medium">
                  No Awards Available
                </h3>

                <p className="mt-3 text-sm text-white/50">
                  Our achievements will be displayed here soon.
                </p>
              </div>
            )}

            {/* Awards Grid */}
            
{/* Awards Grid */}

{!loading && !error && awards.length > 0 && (
  <>
    {/* Mobile Horizontal Carousel */}
    <div className="md:hidden -mx-4 px-4">
      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 scrollbar-hide">

        {awards.map((award, index) => (
          <article
            key={award._id || index}
            className="group relative min-w-[88%] snap-center overflow-hidden rounded-2xl border border-white/15 bg-black/30 backdrop-blur-md transition-all duration-500"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={award.image?.url}
                alt={award.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Trophy Icon */}
              <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A15A]/50 bg-black/40 text-[#C5A15A] backdrop-blur-md">
                <Trophy size={19} strokeWidth={1.5} />
              </div>

              <div className="absolute bottom-5 left-5">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D6B875]">
                  Recognition
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">

              <h3 className="text-xl font-medium leading-snug text-white">
                {award.title}
              </h3>

              <div className="mt-4 flex items-start gap-2 text-sm text-[#C5A15A]">
                <Award size={16} className="mt-0.5 shrink-0" />
                <span>{award.ceremonyName}</span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-white/55">
                <MapPin size={15} className="shrink-0" />
                <span>{award.location}</span>
              </div>

              <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-7 text-white/65">
                {award.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Green Field Realty
                </span>

                <ArrowUpRight
                  size={19}
                  className="text-[#C5A15A]"
                />
              </div>

            </div>
          </article>
        ))}

      </div>

      <p className="mt-2 text-center text-xs tracking-[0.25em] text-[#C5A15A]/60">
        SWIPE TO EXPLORE →
      </p>
    </div>

    {/* Desktop Grid */}
    <div className="hidden gap-7 md:grid md:grid-cols-2 lg:grid-cols-3">

      {awards.map((award, index) => (
        <article
          key={award._id || index}
          data-reveal
          style={{
            transitionDelay: `${index * 150}ms`,
          }}
          className="group overflow-hidden rounded-2xl border border-white/15 bg-black/30 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#C5A15A]/60 hover:bg-black/45"
        >

          {/* Image */}
          <div className="relative h-64 overflow-hidden sm:h-72">

            <img
              src={award.image?.url}
              alt={award.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A15A]/50 bg-black/40 text-[#C5A15A] backdrop-blur-md">
              <Trophy size={19} strokeWidth={1.5} />
            </div>

            <div className="absolute bottom-5 left-5">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D6B875]">
                Recognition
              </span>
            </div>

          </div>

          {/* Content */}
          <div className="p-6 sm:p-7">

            <h3 className="text-xl font-medium leading-snug text-white transition-colors duration-300 group-hover:text-[#D6B875]">
              {award.title}
            </h3>

            <div className="mt-4 flex items-start gap-2 text-sm text-[#C5A15A]">
              <Award size={16} className="mt-0.5 shrink-0" />
              <span>{award.ceremonyName}</span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-white/55">
              <MapPin size={15} className="shrink-0" />
              <span>{award.location}</span>
            </div>

            <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-7 text-white/65">
              {award.description}
            </p>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                Green Field Realty
              </span>

              <ArrowUpRight
                size={19}
                className="text-[#C5A15A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>

          </div>
        </article>
      ))}

    </div>
  </>
)}


          </div>
        </section>

        {/* =================================
            BOTTOM CTA
        ================================== */}
        <section className="px-4 pb-20 pt-12 sm:px-6 sm:pb-28 lg:px-12">

          <div
            data-reveal
            className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#C5A15A]/30 bg-black/35 px-6 py-14 text-center backdrop-blur-md sm:px-12 sm:py-20"
          >

            {/* Decorative Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C5A15A]/10 blur-[100px]" />

            <div className="relative z-10">

              <Sparkles
                size={30}
                className="mx-auto mb-6 text-[#C5A15A]"
              />

              <h2 className="text-3xl font-light sm:text-4xl md:text-5xl">
                Building Trust.
                <br />
                <span className="font-semibold text-[#C5A15A]">
                  Creating Excellence.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Discover our commitment to quality, transparency and
                exceptional real estate experiences.
              </p>

              <button
                onClick={() => navigate("/#projects")}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C5A15A] px-8 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#D6B875] hover:shadow-[0_0_30px_rgba(197,161,90,0.25)]"
              >
                Explore Our Projects
                <ArrowUpRight size={17} />
              </button>

            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default AwardsDetail;