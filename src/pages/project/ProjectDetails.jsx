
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
  TrainFront,
  Train,
  Plane,
  Building2,
  Images,
  Map,
  Box,
} from "lucide-react";

import api from "../../utils/axios.js";

const amenityIcons = {
  waves: Waves,
  dumbbell: Dumbbell,
  "shield-check": ShieldCheck,
  car: Car,
  trees: Trees,
};

const connectivityIcons = {
  metro: TrainFront,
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

      const { data } = await api.get(
        `/api/public/getproject/${id}`
      );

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
      <div className="min-h-screen bg-[#f7f7f2] px-5 py-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-10 w-1/3 rounded bg-[#e9efe8]" />
          <div className="mt-5 h-5 w-1/2 rounded bg-[#e9efe8]" />
          <div className="mt-12 aspect-[16/7] rounded-2xl bg-[#e9efe8]" />
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f7f7f2] px-5">
        <div className="text-center">
          <Building2 className="mx-auto h-12 w-12 text-[#244c3a]" />

          <h2 className="mt-5 font-serif text-3xl text-[#1c2922]">
            Project Not Found
          </h2>

          <p className="mt-3 text-sm text-[#6c776f]">
            {error || "This property does not exist."}
          </p>

          <button
            onClick={fetchProject}
            className="mt-6 rounded-full bg-[#244c3a] px-7 py-3 text-sm text-white hover:bg-[#142e23]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const images = [
    project.propertyThumbnail?.url,
    ...(project.propertyImages || []).map(
      (image) => image.url
    ),
  ].filter(Boolean);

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
    <main className="min-h-screen bg-[#f7f7f2]">

      {/* PROJECT HEADER */}

      <section className="px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.5fr_0.8fr] lg:items-center">

          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-[#244c3a]">
              EXPLORE OUR PROPERTY
            </span>

            <h1 className="mt-5 font-serif text-4xl leading-tight text-[#1c2922] sm:text-5xl lg:text-6xl">
              {project.propertyName}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-[#6c776f] sm:text-base">
              {description}
            </p>

            <button
              onClick={() => scrollToSection("contact")}
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#244c3a] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#142e23]"
            >
              Enquire Now

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>

          {/* PROPERTY INFORMATION */}

          <div className="rounded-2xl border border-[#244c3a]/10 bg-white p-6 shadow-sm sm:p-8">

            <h3 className="font-serif text-2xl text-[#1c2922]">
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
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl">
          <img
            src={project.propertyThumbnail?.url}
            alt={project.propertyName}
            className="h-[300px] w-full object-cover sm:h-[450px] lg:h-[600px]"
          />
        </div>
      </section>

      {/* NAVIGATION */}

      <section className="sticky top-0 z-30 mt-12 border-y border-[#244c3a]/10 bg-[#f7f7f2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-5 py-5 sm:px-8 lg:px-12">

          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="shrink-0 text-sm font-semibold text-[#6c776f] transition-colors hover:text-[#244c3a]"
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

          <div className="mt-8 max-w-4xl">
            <p className="text-sm leading-8 text-[#6c776f] sm:text-base">
              {description}
            </p>
          </div>

        </div>
      </section>

      {/* GALLERY */}

      <section
        id="gallery"
        className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-12"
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
                  key={`${image}-${index}`}
                  className="group overflow-hidden rounded-2xl bg-[#e9efe8]"
                >
                  <img
                    src={image}
                    alt={`${project.propertyName} ${index + 1}`}
                    loading="lazy"
                    className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
                  />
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

          <div className="mt-10 flex min-h-[300px] items-center justify-center rounded-2xl border border-[#244c3a]/10 bg-[#e9efe8] p-8 text-center">

            <div>
              <Box className="mx-auto h-12 w-12 text-[#244c3a]" />

              <h3 className="mt-5 font-serif text-2xl text-[#1c2922]">
                Virtual Tour
              </h3>

              <p className="mt-3 text-sm text-[#6c776f]">
                Explore this property through an immersive 3D experience.
              </p>

              {project.property3DTourUrl ? (
                <a
                  href={project.property3DTourUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex rounded-full bg-[#244c3a] px-6 py-3 text-sm text-white"
                >
                  Start Virtual Tour
                </a>
              ) : (
                <p className="mt-5 text-xs text-[#244c3a]">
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
        className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="LOCATION ADVANTAGE"
            title="Explore The Location"
          />

          <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div className="flex items-center gap-3 text-[#6c776f]">
              <MapPin className="h-5 w-5 text-[#244c3a]" />
              {project.propertyLocation}
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.propertyLocation)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#244c3a]"
            >
              View on Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>

          </div>

          <div className="mt-8 flex min-h-[200px] items-center justify-center rounded-2xl bg-[#e9efe8] p-8">
            <div className="text-center">
              <Map className="mx-auto h-10 w-10 text-[#244c3a]" />
              <p className="mt-3 text-sm text-[#6c776f]">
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
                    key={index}
                    className="rounded-2xl border border-[#244c3a]/10 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <Icon className="h-7 w-7 text-[#244c3a]" />

                    <h3 className="mt-5 text-sm font-semibold text-[#1c2922]">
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

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12">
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
                    key={index}
                    className="flex items-center gap-5 rounded-2xl border border-[#244c3a]/10 bg-[#f7f7f2] p-6"
                  >
                    <div className="rounded-xl bg-[#e9efe8] p-4">
                      <Icon className="h-7 w-7 text-[#244c3a]" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold capitalize text-[#1c2922]">
                        {item.way === "railway"
                          ? "Railway Station"
                          : item.way}
                      </h3>

                      <p className="mt-1 text-xs text-[#6c776f]">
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
                  key={index}
                  className="rounded-xl border border-[#244c3a]/10 bg-white"
                >

                  <button
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === index ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-semibold text-[#1c2922]">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#244c3a] transition-transform ${
                        activeFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-[#244c3a]/10 px-5 py-5 sm:px-6">
                      <p className="text-sm leading-7 text-[#6c776f]">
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
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#244c3a] px-7 py-14 text-center sm:px-14 sm:py-20">

          <span className="text-xs font-semibold tracking-[0.25em] text-[#d4dfd5]">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2 className="mt-5 font-serif text-3xl text-white sm:text-5xl">
            Interested in {project.propertyName}?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#d4dfd5]">
            Get in touch with our team to know more about this property.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f7f7f2] px-8 py-4 text-sm font-semibold text-[#244c3a] transition hover:bg-white"
          >
            Contact Our Team
            <ArrowUpRight className="h-4 w-4" />
          </a>

        </div>
      </section>

    </main>
  );
};


// REUSABLE COMPONENTS

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="rounded-xl bg-[#e9efe8] p-3">
      <Icon className="h-5 w-5 text-[#244c3a]" />
    </div>

    <div>
      <p className="text-xs text-[#6c776f]">{label}</p>
      <p className="mt-1 text-sm font-semibold text-[#1c2922]">
        {value || "Not specified"}
      </p>
    </div>
  </div>
);

const SectionHeading = ({ eyebrow, title }) => (
  <div>
    <span className="text-xs font-semibold tracking-[0.25em] text-[#244c3a]">
      {eyebrow}
    </span>

    <h2 className="mt-4 font-serif text-3xl text-[#1c2922] sm:text-5xl">
      {title}
    </h2>
  </div>
);

const EmptySection = ({ message }) => (
  <div className="mt-8 rounded-2xl bg-[#e9efe8] px-6 py-12 text-center">
    <p className="text-sm text-[#6c776f]">{message}</p>
  </div>
);

export default ProjectDetails;
