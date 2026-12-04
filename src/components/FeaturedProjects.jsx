
import { useEffect, useState } from "react";
import { MapPin, ArrowUpRight, Sparkles } from "lucide-react";
import api from "../utils/axios";

const FeaturedProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await api.get("/api/public/getprojects");

        setProjects(data.data || []);
      } catch (err) {
        console.error("Fetch Projects Error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load projects. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C5A15A]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#C5A15A]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <div
            data-reveal
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A15A]/30 bg-[#C5A15A]/[0.06] px-5 py-2 backdrop-blur-md"
          >
            <Sparkles size={14} className="text-[#D5B46A]" />
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#D5B46A] sm:text-xs">
              OUR PORTFOLIO
            </span>
          </div>

          <h2
            data-reveal
            className="font-serif text-4xl leading-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl"
          >
            Discover Our
            <span className="mt-2 block bg-gradient-to-r from-[#C5A15A] via-[#F0DDAA] to-[#C5A15A] bg-clip-text italic text-transparent">
              Featured Projects.
            </span>
          </h2>

          <p
            data-reveal
            className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-white/60 sm:text-base"
          >
            Explore thoughtfully selected properties in exceptional
            locations. Discover beautifully designed spaces, premium
            amenities, and thoughtfully planned developments that bring
            together comfort, convenience, and modern living.
          </p>

          <a
            data-reveal
            href="#contact"
            className="group mt-8 inline-flex items-center gap-3 border-b border-[#C5A15A]/60 pb-2 text-sm font-semibold text-[#D5B46A] transition-all duration-300 hover:gap-5 hover:border-[#F0DDAA] hover:text-[#F0DDAA]"
          >
            Explore With Us
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div data-reveal key={item} className="animate-pulse">
                <div className="aspect-[4/3] rounded-2xl bg-white/10" />
                <div className="mt-5 h-5 w-2/3 rounded bg-white/10" />
                <div className="mt-3 h-4 w-1/2 rounded bg-white/10" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            data-reveal
            className="rounded-3xl border border-[#C5A15A]/25 bg-black/30 px-6 py-12 text-center backdrop-blur-xl"
          >
            <p className="text-lg font-semibold text-white">
              Projects couldn't be loaded.
            </p>

            <p className="mt-2 text-sm text-white/50">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-7 py-3 text-sm font-semibold text-black transition hover:shadow-[0_0_25px_rgba(197,161,90,0.3)]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && projects.length === 0 && (
          <div
            data-reveal
            className="rounded-3xl border border-[#C5A15A]/25 bg-black/30 px-6 py-16 text-center backdrop-blur-xl"
          >
            <Sparkles
              size={32}
              className="mx-auto mb-5 text-[#C5A15A]"
            />

            <h3 className="font-serif text-2xl text-[#D5B46A]">
              Something Beautiful Is Coming.
            </h3>

            <p className="mt-3 text-sm text-white/50">
              Our featured projects will be available soon.
            </p>
          </div>
        )}

        {/* Projects Grid */}
        
{/* Projects Grid */}
{!loading && !error && projects.length > 0 && (
  <>
    {/* Mobile Horizontal Carousel */}
    <div className="md:hidden -mx-5 px-5">
      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 scrollbar-hide">
        {projects.map((project, index) => (
          <article
            key={project._id}
            data-reveal
            className="group relative min-w-[85%] snap-center overflow-hidden rounded-2xl border border-[#C5A15A]/25 bg-black/30 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-md"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-black/30">
              <img
                src={project.propertyThumbnail?.url}
                alt={project.propertyName}
                loading="lazy"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#D5B46A]/40 bg-black/45 px-4 py-2 text-xs font-semibold text-[#E8D39B] backdrop-blur-xl">
                <Sparkles size={13} />
                Featured Property
              </span>
            </div>

            {/* Details */}
            <div className="p-5">
              <h3 className="font-serif text-2xl text-white">
                {project.propertyName}
              </h3>

              <div className="mt-4 flex items-center gap-2 text-sm text-white/55">
                <MapPin size={16} className="shrink-0 text-[#C5A15A]" />
                {project.propertyLocation}
              </div>

              <div className="my-5 h-px bg-gradient-to-r from-[#C5A15A]/40 via-white/10 to-transparent" />

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs tracking-wide text-white/40">
                    PROPERTY SIZE
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white/90">
                    {project.propertySize}
                  </p>
                </div>

                <a
                  href={`/projects/${project._id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-5 py-2.5 text-xs font-semibold text-black"
                >
                  View Details
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-2 text-center text-xs tracking-widest text-[#D5B46A]/60">
        SWIPE TO EXPLORE →
      </p>
    </div>

    {/* Desktop Grid */}
    <div className="hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <article
          key={project._id}
          data-reveal
          style={{ transitionDelay: `${index * 150}ms` }}
          className="group relative overflow-hidden rounded-2xl border border-[#C5A15A]/25 bg-black/30 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#D5B46A]/70 hover:bg-black/45"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-black/30">
            <img
              src={project.propertyThumbnail?.url}
              alt={project.propertyName}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#D5B46A]/40 bg-black/45 px-4 py-2 text-xs font-semibold text-[#E8D39B] backdrop-blur-xl">
              <Sparkles size={13} />
              Featured Property
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <h3 className="font-serif text-2xl text-white transition-colors group-hover:text-[#E8D39B]">
              {project.propertyName}
            </h3>

            <div className="mt-4 flex items-center gap-2 text-sm text-white/55">
              <MapPin size={16} className="shrink-0 text-[#C5A15A]" />
              {project.propertyLocation}
            </div>

            <div className="my-5 h-px bg-gradient-to-r from-[#C5A15A]/40 via-white/10 to-transparent" />

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs tracking-wide text-white/40">PROPERTY SIZE</p>
                <p className="mt-2 text-sm font-semibold text-white/90">
                  {project.propertySize}
                </p>
              </div>

              <a
                href={`/projects/${project._id}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-5 py-2.5 text-xs font-semibold text-black transition hover:shadow-[0_0_25px_rgba(197,161,90,0.3)]"
              >
                View Details
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </>
)}


      </div>
    </section>
  );
};

export default FeaturedProjects;
