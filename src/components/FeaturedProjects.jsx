import { useEffect, useState } from "react";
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
        const end=data.data.length;
        setProjects(data.data.slice(0, end));
      } catch (err) {
        console.error("Fetch Projects Error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load projects. Please try again.",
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
      className="bg-[#f7f7f2] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-5">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#244c3a]">
              OUR PORTFOLIO
            </span>

            <h2 className="font-serif text-4xl leading-tight text-[#1c2922] sm:text-5xl lg:text-6xl">
              Discover Our
              <span className="block italic text-[#244c3a]">
                Featured Projects.
              </span>
            </h2>

            <p className="w-full text-sm leading-8 text-[#6c776f] sm:text-base">
              Explore thoughtfully selected properties in exceptional locations.
              Find a space that feels like the beginning of something special.
              Discover beautifully designed spaces, premium amenities, and
              thoughtfully planned developments that bring together comfort,
              convenience, and modern living. Let us help you find a property
              that perfectly matches your lifestyle and aspirations.
            </p>

            <a
              href="#contact"
              className="group mt-2 inline-flex items-center gap-3 border-b border-[#244c3a] pb-2 text-sm font-semibold text-[#244c3a] transition-all hover:gap-5"
            >
              Explore With Us <span>→</span>
            </a>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-[4/3] rounded-2xl bg-[#e9efe8]" />
                <div className="mt-5 h-5 w-2/3 rounded bg-[#e9efe8]" />
                <div className="mt-3 h-4 w-1/2 rounded bg-[#e9efe8]" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl bg-[#e9efe8] px-6 py-12 text-center">
            <p className="text-lg font-semibold text-[#1c2922]">
              Projects couldn't be loaded.
            </p>
            <p className="mt-2 text-sm text-[#6c776f]">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-[#244c3a] px-6 py-3 text-sm text-white hover:bg-[#142e23]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && projects.length === 0 && (
          <div className="rounded-2xl bg-[#e9efe8] px-6 py-16 text-center">
            <h3 className="font-serif text-2xl text-[#244c3a]">
              Something Beautiful Is Coming.
            </h3>
            <p className="mt-3 text-sm text-[#6c776f]">
              Our featured projects will be available soon.
            </p>
          </div>
        )}

        {/* Projects */}
        {!loading && !error && projects.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project._id}
                className="group overflow-hidden rounded-2xl border border-[#244c3a]/10 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e9efe8]">
                  <img
                    src={project.propertyThumbnail?.url}
                    alt={project.propertyName}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#142e23]/30 to-transparent" />

                  <span className="absolute bottom-4 left-4 rounded-full bg-[#f7f7f2]/95 px-4 py-2 text-xs font-medium text-[#244c3a]">
                    Featured Property
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-2xl font-medium text-[#1c2922] transition-colors group-hover:text-[#244c3a]">
                    {project.propertyName}
                  </h3>

                  {/* Location */}
                  <div className="mt-3 flex items-center gap-2 text-sm text-[#6c776f]">
                    <svg
                      className="h-4 w-4 shrink-0 text-[#244c3a]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>

                    {project.propertyLocation}
                  </div>

                  <div className="my-5 h-px bg-[#244c3a]/10" />

                  {/* Size and CTA */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#6c776f]">Property Size</p>

                      <p className="mt-1 text-sm font-semibold text-[#1c2922]">
                        {project.propertySize}
                      </p>
                    </div>

                    <a
                      href={`/projects/${project._id}`}
                      className="rounded-full bg-[#244c3a] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#142e23]"
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
export default FeaturedProjects;