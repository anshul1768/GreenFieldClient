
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
    <FloatingSiteVisit/>
    <main className="min-h-screen bg-[#0B0B0B] text-[#F5F5F5]">

      {/* PROJECT HEADER */}
      <section className="px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.5fr_0.8fr] lg:items-center">

          <div>
            <span
              data-reveal
              className="text-xs font-semibold tracking-[0.25em] text-[#C5A15A]"
            >
              EXPLORE OUR PROPERTY
            </span>

            <h1
              data-reveal
              className="mt-5 font-serif text-4xl leading-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl"
            >
              {project.propertyName}
            </h1>

            <p
              data-reveal
              className="mt-5 max-w-2xl text-sm leading-8 text-[#A3A3A3] sm:text-base"
            >
              {description}
            </p>

            <button
              data-reveal
              onClick={() => scrollToSection("contact")}
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#C5A15A] px-7 py-4 text-sm font-semibold text-[#101010] transition-all hover:bg-[#D5B46A]"
            >
              Enquire Now

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>

          {/* PROPERTY INFORMATION */}
          <div
            data-reveal
            className="rounded-2xl border border-[#C5A15A]/20 bg-[#171717] p-6 shadow-xl sm:p-8"
          >
            <h3 className="font-serif text-2xl text-[#C5A15A]">
              Property Information
            </h3>

            <div className="mt-7 space-y-6">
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
      </section>

      {/* HERO IMAGE */}
      <section className="px-5 sm:px-8 lg:px-12">
        <div
          data-reveal
          className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#C5A15A]/20"
        >
          <img
            src={project.propertyThumbnail?.url}
            alt={project.propertyName}
            className="h-[300px] w-full object-cover sm:h-[450px] lg:h-[600px]"
          />
        </div>
      </section>

      {/* NAVIGATION - Always visible */}
      <section className="sticky top-0 z-30 mt-12 border-y border-[#C5A15A]/20 bg-[#101010]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-5 py-5 sm:px-8 lg:px-12">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="shrink-0 text-sm font-semibold text-[#A3A3A3] transition-colors hover:text-[#C5A15A]"
            >
              {section.label}
            </button>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section
        id="overview"
        className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="PROJECT OVERVIEW"
            title="About the Project"
          />

          <div data-reveal className="mt-8 max-w-4xl">
            <p className="text-sm leading-8 text-[#A3A3A3] sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="scroll-mt-24 border-y border-[#C5A15A]/10 bg-[#111111] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="VISUAL EXPERIENCE"
            title="Project Gallery"
          />

          {images.length > 0 ? (
  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {images.map((image, index) => (
      <div
        data-reveal
        key={`${image.url}-${index}`}
        className="group overflow-hidden rounded-2xl border border-[#C5A15A]/15 bg-[#171717]"
      >
        <div className="overflow-hidden">
          <img
            src={image.url}
            alt={image.name}
            loading="lazy"
            className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
          />
        </div>

        <div className="px-5 py-4">
          <h3 className="text-sm font-semibold text-[#C5A15A]">
            {image.name}
          </h3>
        </div>
      </div>
    ))}
  </div>
) : (
  <EmptySection message="Project images coming soon." />
)}
        </div>
      </section>

      {/* 3D TOUR */}
      <section
        id="tour"
        className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="VIRTUAL EXPERIENCE"
            title="Explore In 3D"
          />

          <div
            data-reveal
            className="mt-10 flex min-h-[300px] items-center justify-center rounded-2xl border border-[#C5A15A]/20 bg-[#171717] p-8 text-center"
          >
            <div>
              <Box className="mx-auto h-12 w-12 text-[#C5A15A]" />

              <h3 className="mt-5 font-serif text-2xl text-[#F5F5F5]">
                Virtual Tour
              </h3>

              <p className="mt-3 text-sm text-[#A3A3A3]">
                Explore this property through an immersive 3D experience.
              </p>

              {project.property3DTourUrl ? (
                <a
                  href={project.property3DTourUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex rounded-full bg-[#C5A15A] px-6 py-3 text-sm font-semibold text-[#101010] transition hover:bg-[#D5B46A]"
                >
                  Start Virtual Tour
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
        className="scroll-mt-24 border-y border-[#C5A15A]/10 bg-[#111111] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="LOCATION ADVANTAGE"
            title="Explore The Location"
          />

          <div
            data-reveal
            className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3 text-[#A3A3A3]">
              <MapPin className="h-5 w-5 text-[#C5A15A]" />
              {project.propertyLocation}
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.propertyLocation)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A15A] transition hover:text-[#D5B46A]"
            >
              View on Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div
            data-reveal
            className="mt-8 flex min-h-[200px] items-center justify-center rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-8"
          >
            <div className="text-center">
              <Map className="mx-auto h-10 w-10 text-[#C5A15A]" />
              <p className="mt-3 text-sm text-[#A3A3A3]">
                {project.propertyLocation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="LIFESTYLE & COMFORT"
            title="Project Amenities"
          />

          {project.amenities?.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {project.amenities.map((amenity, index) => {
                const Icon =
                  amenityIcons[amenity.icon] || CheckCircle2;

                return (
                  <div
                    data-reveal
                    key={index}
                    className="rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-6 transition-all hover:-translate-y-1 hover:border-[#C5A15A]/50 hover:shadow-lg hover:shadow-[#C5A15A]/5"
                  >
                    <Icon className="h-7 w-7 text-[#C5A15A]" />

                    <h3 className="mt-5 text-sm font-semibold text-[#F5F5F5]">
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

      {/* CONNECTIVITY */}
      <section className="border-y border-[#C5A15A]/10 bg-[#111111] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="CONNECTED LIVING"
            title="Connectivity"
          />

          {project.connectivity?.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {project.connectivity.map((item, index) => {
                const Icon =
                  connectivityIcons[item.way] || MapPin;

                return (
                  <div
                    data-reveal
                    key={index}
                    className="flex items-center gap-5 rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-6"
                  >
                    <div className="rounded-xl bg-[#C5A15A]/10 p-4">
                      <Icon className="h-7 w-7 text-[#C5A15A]" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold capitalize text-[#F5F5F5]">
                        {item.way === "railway"
                          ? "Railway Station"
                          : item.way}
                      </h3>

                      <p className="mt-1 text-xs text-[#A3A3A3]">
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
      <section className="px-5 py-20 sm:px-8 lg:px-12">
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
                      setActiveFaq(
                        activeFaq === index ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-semibold text-[#F5F5F5]">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C5A15A] transition-transform ${
                        activeFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-[#C5A15A]/15 px-5 py-5 sm:px-6">
                      <p className="text-sm leading-7 text-[#A3A3A3]">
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
        className="scroll-mt-24 px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div
          data-reveal
          className="mx-auto max-w-7xl rounded-3xl border border-[#C5A15A]/30 bg-[#171717] px-7 py-14 text-center shadow-2xl shadow-[#C5A15A]/5 sm:px-14 sm:py-20"
        >
          <span className="text-xs font-semibold tracking-[0.25em] text-[#C5A15A]">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2 className="mt-5 font-serif text-3xl text-[#F5F5F5] sm:text-5xl">
            Interested in {project.propertyName}?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A3A3A3]">
            Get in touch with our team to know more about this property.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#C5A15A] px-8 py-4 text-sm font-semibold text-[#101010] transition hover:bg-[#D5B46A]"
          >
            Contact Our Team
            <ArrowUpRight className="h-4 w-4" />
          </a>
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
