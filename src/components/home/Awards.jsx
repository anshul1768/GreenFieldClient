
import { useEffect, useState } from "react";
import {
  Award,
  ArrowUpRight,
  MapPin,
  Sparkles,
  CalendarDays,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

const Awards = () => {
  const navigate = useNavigate();

  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAwards = async () => {
      try {
        const response = await api.get("/api/public/getawards");

        setAwards(response.data.data || []);
      } catch (error) {
        console.error("Failed to fetch awards:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAwards();
  }, []);

  const featuredAward = awards[0];
  const otherAwards = awards.slice(1, 3);

  return (
    <section className="relative overflow-hidden  px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-12 lg:py-28">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#C5A15A]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div
          data-reveal
          className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C5A15A] sm:text-xs">
              <Sparkles size={14} />
              Our Achievements
            </p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Awards &
              <span className="ml-2 italic text-[#C5A15A]">
                Recognition
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              Every recognition represents our dedication to quality,
              trust and excellence in real estate.
            </p>
          </div>

          {!loading && awards.length > 0 && (
            <button
              onClick={() => navigate("/awardsdetail")}
              className="group flex w-fit items-center gap-3 border-b border-[#C5A15A]/50 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A15A] transition-colors hover:text-white"
            >
              View All Awards
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#C5A15A] border-t-transparent" />
          </div>
        )}

        {/* Empty State */}
        {!loading && awards.length === 0 && (
          <div
            data-reveal
            className="border border-white/10 bg-[#191814] px-5 py-16 text-center"
          >
            <Award
              size={42}
              strokeWidth={1}
              className="mx-auto mb-5 text-[#C5A15A]"
            />

            <h3 className="font-serif text-2xl">
              Recognition Coming Soon
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-white/40">
              We look forward to sharing our achievements and recognitions
              with you.
            </p>
          </div>
        )}

        {/* Awards Content */}
        {!loading && featuredAward && (
          <>
            {/* Featured Award */}
            <div
              data-reveal
              onClick={() => navigate("/awardsdetail")}
              className="group mb-6 cursor-pointer overflow-hidden border border-[#C5A15A]/25 bg-[#191814] transition-colors duration-500 hover:border-[#C5A15A]/50"
            >
              <div className="grid md:grid-cols-2">

                {/* Featured Image */}
                <div className="relative min-h-[260px] overflow-hidden sm:min-h-[360px] md:min-h-[430px]">
                  <img
                    src={featuredAward.image?.url}
                    alt={featuredAward.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute left-5 top-5 flex items-center gap-2 bg-[#C5A15A] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-black sm:left-7 sm:top-7">
                    <Award size={14} />
                    Featured Award
                  </div>

                  <p className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.25em] text-white/70 sm:bottom-7 sm:left-7">
                    Green Field Realty
                  </p>
                </div>

                {/* Featured Details */}
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-14">

                  <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C5A15A]">
                    Recognition of Excellence
                  </p>

                  <h3 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
                    {featuredAward.title}
                  </h3>

                  <div className="mt-5 flex items-start gap-3 text-sm text-white/50">
                    <Award
                      size={17}
                      className="mt-0.5 shrink-0 text-[#C5A15A]"
                    />
                    <span>{featuredAward.ceremonyName}</span>
                  </div>

                  <div className="mt-3 flex items-start gap-3 text-sm text-white/50">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#C5A15A]"
                    />
                    <span>{featuredAward.location}</span>
                  </div>

                  <p className="mt-6 line-clamp-4 text-sm leading-7 text-white/50">
                    {featuredAward.description}
                  </p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/awardsdetail");
                    }}
                    className="mt-8 inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A15A] transition-all hover:gap-5"
                  >
                    Explore Recognition
                    <ArrowUpRight size={16} />
                  </button>

                </div>
              </div>
            </div>

            {/* Other Awards */}
            {otherAwards.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {otherAwards.map((award, index) => (
                  <div
                    key={award._id}
                    data-reveal
                    style={{ transitionDelay: `${index * 150}ms` }}
                    onClick={() => navigate("/awardsdetail")}
                    className="group cursor-pointer overflow-hidden border border-white/10 bg-[#171714] transition-all duration-500 hover:border-[#C5A15A]/40 hover:bg-[#1D1B16]"
                  >

                    {/* Award Image */}
                    <div className="relative h-52 overflow-hidden sm:h-60">
                      <img
                        src={award.image?.url}
                        alt={award.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                      <div className="absolute bottom-4 left-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8B875]">
                        <Award size={15} />
                        Recognition
                      </div>
                    </div>

                    {/* Award Details */}
                    <div className="p-5 sm:p-7">

                      <h3 className="font-serif text-xl leading-snug text-white sm:text-2xl">
                        {award.title}
                      </h3>

                      <p className="mt-3 flex items-start gap-2 text-xs leading-6 text-white/50">
                        <Sparkles
                          size={15}
                          className="mt-1 shrink-0 text-[#C5A15A]"
                        />
                        {award.ceremonyName}
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-xs text-white/40">
                        <MapPin
                          size={14}
                          className="shrink-0 text-[#C5A15A]"
                        />
                        {award.location}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A15A]">
                          View Recognition
                        </span>

                        <ArrowUpRight
                          size={18}
                          className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C5A15A]"
                        />
                      </div>

                    </div>
                  </div>
                ))}

              </div>
            )}

            {/* View All Bottom */}
            <div data-reveal className="mt-10 text-center">
              <button
                onClick={() => navigate("/awardsdetail")}
                className="inline-flex items-center gap-3 border border-[#C5A15A]/40 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A15A] transition-all duration-300 hover:bg-[#C5A15A] hover:text-black sm:px-9"
              >
                Discover All Awards
                <ArrowUpRight size={16} />
              </button>
            </div>
          </>
        )}

      </div>
    </section>
  );
};

export default Awards;
