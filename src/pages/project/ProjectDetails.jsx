
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  MapPin,
  Ruler,
  IndianRupee,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight,
  Waves,
  Dumbbell,
  ShieldCheck,
  Car,
  Trees,
  Train,
  Plane,
  Building2,
  Map,
  Box,
} from "lucide-react";

import api from "../../utils/axios.js";
import FloatingSiteVisit from "../../components/FloatingSiteVisit.jsx";

const amenityIcons = {
  waves: Waves,
  dumbbell: Dumbbell,
  "shield-check": ShieldCheck,
  car: Car,
  trees: Trees,
};

const connectivityIcons = {
  metro: Train,
  railway: Train,
  airport: Plane,
};

const ProjectDetails = () => {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);

  const fetchProject = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get(`/api/public/getproject/${id}`);

      setProject(data.data);
    } catch (err) {
      console.error("Project Fetch Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load project details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] px-5 py-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-10 w-1/3 rounded bg-[#202020]" />
          <div className="mt-5 h-5 w-1/2 rounded bg-[#202020]" />
          <div className="mt-12 aspect-[16/7] rounded-2xl bg-[#202020]" />
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (

      <div className="flex min-h-[70vh] items-center justify-center bg-[#0B0B0B] px-5">
        <div className="text-center">
          <Building2 className="mx-auto h-12 w-12 text-[#C5A15A]" />

          <h2 className="mt-5 font-serif text-3xl text-[#F5F5F5]">
            Project Not Found
          </h2>

          <p className="mt-3 text-sm text-[#A3A3A3]">
            {error || "This property does not exist."}
          </p>

          <button
            onClick={fetchProject}
            className="mt-6 rounded-full bg-[#C5A15A] px-7 py-3 text-sm font-semibold text-[#101010] transition hover:bg-[#D5B46A]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const images = [
  ...(project.propertyThumbnail?.url
    ? [
        {
          url: project.propertyThumbnail.url,
          name: "Property Thumbnail",
        },
      ]
    : []),

  ...(project.propertyImages || []).map((image) => ({
    url: image.url,
    name: image.name || "Property Image",
  })),
];
  const description =
    project.propertyDescription ||
    "Discover thoughtfully designed spaces, exceptional surroundings and a lifestyle that brings together comfort, convenience and modern living.";

  const sections = [
    { label: "Overview", id: "overview" },
    { label: "Gallery", id: "gallery" },
    { label: "3D Tour", id: "tour" },
    { label: "Location", id: "location" },
  ];

  
return (
  <>
    <FloatingSiteVisit />

    <main className="min-h-screen overflow-hidden bg-[#0B0B0B] text-[#F5F5F5]">

      {/* PROPERTY INTRODUCTION */}
      <section className="px-5 pb-10 pt-16 sm:px-8 sm:pt-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div data-reveal>
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.3em] text-[#C5A15A] sm:text-xs">
              <span className="h-px w-8 bg-[#C5A15A]" />
              EXPLORE OUR PROPERTY
            </span>

            <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
              {project.propertyName}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/50">
              <MapPin size={17} className="text-[#C5A15A]" />
              {project.propertyLocation}
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-8 text-white/55 sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* PROPERTY GALLERY - FIRST PRIORITY */}
      <section
        id="gallery"
        className="scroll-mt-28 px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 flex items-end justify-between gap-4">
            <div data-reveal>
              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#C5A15A]">
                VISUAL EXPERIENCE
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Property Gallery
              </h2>
            </div>

            <span className="pb-1 text-xs text-white/40">
              {images.length} Photos
            </span>
          </div>

          {images.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

              {images.map((image, index) => (
                <div
                  data-reveal
                  key={`${image.url}-${index}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  className={`group relative overflow-hidden rounded-xl border border-[#C5A15A]/15 bg-[#171717]
                    ${index === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
                  `}
                >
                  <div className={`relative overflow-hidden ${
                    index === 0
                      ? "aspect-[4/3] sm:h-full sm:min-h-[400px]"
                      : "aspect-[4/3]"
                  }`}>
                    <img
                      src={image.url}
                      alt={image.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />

                    <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6">
                      <span className="text-[10px] tracking-[0.2em] text-[#E8D39B]">
                        PROPERTY IMAGE {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-2 font-serif text-xl text-white sm:text-2xl">
                        {image.name}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          ) : (
            <EmptySection message="Project images coming soon." />
          )}
        </div>
      </section>

      {/* STICKY NAVIGATION */}
      <section className="sticky top-0 z-30 border-y border-[#C5A15A]/20 bg-[#101010]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl gap-7 overflow-x-auto px-5 py-4 scrollbar-hide sm:px-8 lg:px-12">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="shrink-0 text-xs font-semibold text-white/50 transition-colors hover:text-[#D5B46A] sm:text-sm"
            >
              {section.label}
            </button>
          ))}
        </div>
      </section>

      {/* OVERVIEW + PROPERTY INFORMATION */}
      <section
        id="overview"
        className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="PROJECT OVERVIEW"
            title="Discover Your Property"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">

            <div data-reveal>
              <h3 className="font-serif text-2xl text-[#D5B46A]">
                About the Project
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/55 sm:text-base">
                {description}
              </p>
            </div>

            <div
              data-reveal
              className="rounded-2xl border border-[#C5A15A]/20 bg-[#151515] p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl text-[#D5B46A]">
                Property Information
              </h3>

              <div className="mt-8 space-y-6">
                <InfoItem
                  icon={MapPin}
                  label="Location"
                  value={project.propertyLocation}
                />

                <InfoItem
                  icon={Ruler}
                  label="Property Size"
                  value={project.propertySize}
                />

                <InfoItem
                  icon={IndianRupee}
                  label="Price"
                  value={
                    project.propertyPrice
                      ? `₹${Number(project.propertyPrice).toLocaleString("en-IN")}`
                      : "Contact for Price"
                  }
                />

                <InfoItem
                  icon={CheckCircle2}
                  label="Availability"
                  value={project.status}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="border-y border-[#C5A15A]/10 bg-[#111111] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="LIFESTYLE & COMFORT"
            title="Project Amenities"
          />

          {project.amenities?.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">

              {project.amenities.map((amenity, index) => {
                const Icon = amenityIcons[amenity.icon] || CheckCircle2;

                return (
                  <div
                    data-reveal
                    key={index}
                    className="group rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#C5A15A]/50 sm:p-6"
                  >
                    <Icon className="h-7 w-7 text-[#C5A15A] transition-transform duration-300 group-hover:scale-110" />

                    <h3 className="mt-5 text-sm font-semibold text-white">
                      {amenity.name}
                    </h3>
                  </div>
                );
              })}

            </div>
          ) : (
            <EmptySection message="Amenities coming soon." />
          )}

        </div>
      </section>

      {/* 3D TOUR */}
      <section
        id="tour"
        className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="VIRTUAL EXPERIENCE"
            title="Explore In 3D"
          />

          <div
            data-reveal
            className="relative mt-10 flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[#C5A15A]/20 bg-[#171717] p-7 sm:min-h-[350px] sm:p-12"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C5A15A]/10 blur-[100px]" />

            <div className="relative text-center">
              <Box className="mx-auto h-12 w-12 text-[#C5A15A]" />

              <h3 className="mt-5 font-serif text-3xl">
                Virtual Tour
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-white/50">
                Explore this property through an immersive 3D experience.
              </p>

              {project.property3DTourUrl ? (
                <a
                  href={project.property3DTourUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C5A15A] px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#D5B46A]"
                >
                  Start Virtual Tour
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <p className="mt-5 text-xs text-[#C5A15A]">
                  Virtual tour coming soon.
                </p>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* LOCATION */}
      <section
        id="location"
        className="scroll-mt-24 border-y border-[#C5A15A]/10 bg-[#111111] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="LOCATION ADVANTAGE"
            title="Explore The Location"
          />

          <div
            data-reveal
            className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3 text-sm text-white/55">
              <MapPin className="h-5 w-5 shrink-0 text-[#C5A15A]" />
              {project.propertyLocation}
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.propertyLocation)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A15A] transition hover:text-[#D5B46A]"
            >
              View on Google Maps
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div
            data-reveal
            className="mt-8 flex min-h-[200px] items-center justify-center rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-8"
          >
            <div className="text-center">
              <Map className="mx-auto h-10 w-10 text-[#C5A15A]" />

              <p className="mt-4 text-sm text-white/55">
                {project.propertyLocation}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CONNECTIVITY */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="CONNECTED LIVING"
            title="Connectivity"
          />

          {project.connectivity?.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {project.connectivity.map((item, index) => {
                const Icon = connectivityIcons[item.way] || MapPin;

                return (
                  <div
                    data-reveal
                    key={index}
                    className="flex items-center gap-5 rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-6"
                  >
                    <div className="shrink-0 rounded-xl bg-[#C5A15A]/10 p-4">
                      <Icon className="h-7 w-7 text-[#C5A15A]" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold capitalize text-white">
                        {item.way === "railway"
                          ? "Railway Station"
                          : item.way}
                      </h3>

                      <p className="mt-2 text-xs text-white/45">
                        Nearby Connectivity
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>
          ) : (
            <EmptySection message="Connectivity details coming soon." />
          )}

        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-[#C5A15A]/10 bg-[#111111] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">

          <SectionHeading
            eyebrow="GOT QUESTIONS?"
            title="Frequently Asked Questions"
          />

          <div className="mt-10 space-y-4">

            {project.faqs?.length > 0 ? (
              project.faqs.map((faq, index) => (
                <div
                  data-reveal
                  key={index}
                  className="rounded-xl border border-[#C5A15A]/15 bg-[#171717]"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    aria-expanded={activeFaq === index}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-semibold text-white">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C5A15A] transition-transform duration-300 ${
                        activeFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-[#C5A15A]/15 px-5 py-5 sm:px-6">
                      <p className="text-sm leading-7 text-white/55">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <EmptySection message="FAQs coming soon." />
            )}

          </div>
        </div>
      </section>

      {/* ENQUIRY CTA */}
      <section
        id="contact"
        className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div
          data-reveal
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#C5A15A]/30 bg-[#171717] px-6 py-14 text-center shadow-2xl shadow-[#C5A15A]/5 sm:px-14 sm:py-20"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C5A15A]/10 blur-[100px]" />

          <div className="relative">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#C5A15A] sm:text-xs">
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">
              Interested in {project.propertyName}?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
              Get in touch with our team to know more about this property.
            </p>

            <a
              href="/#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-8 py-4 text-sm font-semibold text-black transition hover:shadow-[0_0_25px_rgba(197,161,90,0.3)]"
            >
              Contact Our Team
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

    </main>
  </>
);


};



// REUSABLE COMPONENTS

const InfoItem = ({ icon: Icon, label, value }) => (
  <div data-reveal className="flex items-center gap-4">
    <div className="rounded-xl bg-[#C5A15A]/10 p-3">
      <Icon className="h-5 w-5 text-[#C5A15A]" />
    </div>

    <div>
      <p className="text-xs text-[#A3A3A3]">{label}</p>

      <p className="mt-1 text-sm font-semibold text-[#F5F5F5]">
        {value || "Not specified"}
      </p>
    </div>
  </div>
);

const SectionHeading = ({ eyebrow, title }) => (
  <div data-reveal>
    <span className="text-xs font-semibold tracking-[0.25em] text-[#C5A15A]">
      {eyebrow}
    </span>

    <h2 className="mt-4 font-serif text-3xl text-[#F5F5F5] sm:text-5xl">
      {title}
    </h2>
  </div>
);

const EmptySection = ({ message }) => (
  <div
    data-reveal
    className="mt-8 rounded-2xl border border-[#C5A15A]/15 bg-[#171717] px-6 py-12 text-center"
  >
    <p className="text-sm text-[#A3A3A3]">{message}</p>
  </div>
  
);

export default ProjectDetails;
