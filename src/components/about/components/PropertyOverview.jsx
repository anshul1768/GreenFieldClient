
import { useEffect, useState } from "react";
import {
  MapPin,
  Home,
  Ruler,
  IndianRupee,
  CheckCircle2,
  Train,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import api from "../../../utils/axios";

const formatPrice = (price) => {
  if (!price) return "Price on Request";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

const PropertyOverview = () => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await api.get("/api/public/getprojects");
        setProperty(data.data?.[0] || null);
      } catch (err) {
        console.error("Property fetch error:", err);
        setError("Unable to load property information.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, []);

  if (loading) {
    return (
      <section className="bg-[#0B0B0B] py-20 text-center">
        <div className="w-9 h-9 border-2 border-[#C5A15A]/30 border-t-[#C5A15A] rounded-full animate-spin mx-auto" />
      </section>
    );
  }

  if (error || !property) return null;

  const {
    propertyName,
    propertySize,
    propertyLocation,
    propertyPrice,
    propertyType,
    propertyDescription,
    status,
    amenities = [],
    connectivity = [],
    faqs = [],
  } = property;

  return (
    <section
      id="about"
      className="bg-[#0B0B0B] text-white py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* INTRODUCTION */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-[#C5A15A]" />
              <p className="text-[#C5A15A] text-xs tracking-[0.3em] uppercase">
                Discover Green Fields
              </p>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight">
              A Place To Call
              <span className="text-[#C5A15A]"> Your Own.</span>
            </h2>
          </div>

          <div>
            <p className="text-gray-400 leading-8">
              {propertyDescription ||
                `${propertyName} offers an opportunity to own a property in ${propertyLocation || "a convenient location"}. Discover the property details, features and connectivity.`}
            </p>

            <div className="flex items-center gap-2 mt-5 text-sm text-gray-300">
              <MapPin size={17} className="text-[#C5A15A]" />
              {propertyLocation}
            </div>
          </div>
        </div>

        {/* PROPERTY HIGHLIGHTS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden mb-24">
          {[
            {
              icon: Home,
              label: "Property Type",
              value: propertyType || "Residential",
            },
            {
              icon: Ruler,
              label: "Property Size",
              value: propertySize || "On Request",
            },
            {
              icon: IndianRupee,
              label: "Property Price",
              value: formatPrice(propertyPrice),
            },
            {
              icon: ShieldCheck,
              label: "Availability",
              value: status || "Contact Us",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`p-6 sm:p-8 bg-[#111111] hover:bg-[#171717] transition ${
                  index % 2 === 0 ? "border-r" : ""
                } ${
                  index < 2 ? "border-b lg:border-b-0" : ""
                } ${
                  index !== 3 ? "lg:border-r" : ""
                } border-white/10`}
              >
                <Icon className="text-[#C5A15A] mb-5" size={24} />

                <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">
                  {item.label}
                </p>

                <p className="text-white text-lg sm:text-xl font-medium">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* AMENITIES */}
        <div className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-[#C5A15A] text-xs tracking-[0.3em] uppercase mb-4">
                Designed For Living
              </p>

              <h3 className="text-3xl sm:text-4xl font-light">
                Property <span className="text-[#C5A15A]">Features</span>
              </h3>
            </div>

            <p className="text-gray-500 text-sm max-w-sm">
              Explore the features and facilities available at {propertyName}.
            </p>
          </div>

          {amenities.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {amenities.map((amenity, index) => {
                const name =
                  typeof amenity === "string"
                    ? amenity
                    : amenity.name || amenity.title || amenity.label;

                return (
                  <div
                    key={amenity._id || index}
                    className="p-6 bg-[#111111] border border-white/10 rounded-xl hover:border-[#C5A15A]/50 transition"
                  >
                    <CheckCircle2
                      className="text-[#C5A15A] mb-4"
                      size={22}
                    />
                    <p className="text-gray-200 text-sm font-medium">
                      {name || "Property Feature"}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              Property features will be updated soon.
            </p>
          )}
        </div>

        {/* CONNECTIVITY */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          <div>
            <p className="text-[#C5A15A] text-xs tracking-[0.3em] uppercase mb-4">
              Location Advantage
            </p>

            <h3 className="text-3xl sm:text-4xl font-light leading-tight mb-6">
              Everything Within
              <span className="text-[#C5A15A]"> Reach.</span>
            </h3>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#C5A15A]/10 rounded-xl">
                <MapPin className="text-[#C5A15A]" size={23} />
              </div>

              <div>
                <p className="text-white font-medium mb-2">
                  Property Location
                </p>
                <p className="text-gray-400 text-sm leading-7">
                  {propertyLocation || "Contact us for location details."}
                </p>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(propertyLocation || propertyName)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-7 text-[#C5A15A] text-sm hover:gap-4 transition-all"
            >
              Explore Location <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="bg-[#111111] border border-white/10 rounded-2xl p-7 sm:p-9">
            <div className="flex items-center gap-3 mb-8">
              <Train className="text-[#C5A15A]" size={24} />
              <h3 className="text-xl font-medium">Connectivity</h3>
            </div>

            {connectivity.length > 0 ? (
              <div className="space-y-5">
                {connectivity.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="flex items-center gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0"
                  >
                    <CheckCircle2
                      className="text-[#C5A15A] shrink-0"
                      size={20}
                    />

                    <div>
                      <p className="text-gray-200 capitalize">
                        {item.way || item.name || "Nearby Facility"}
                      </p>

                      {item.distance && (
                        <p className="text-gray-500 text-sm mt-1">
                          {item.distance}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">
                Connectivity details will be updated soon.
              </p>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#C5A15A] text-xs tracking-[0.3em] uppercase mb-4">
              Need To Know More?
            </p>

            <h3 className="text-3xl sm:text-4xl font-light">
              Frequently Asked <span className="text-[#C5A15A]">Questions</span>
            </h3>
          </div>

          {faqs.length > 0 ? (
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={faq._id || index}
                  className="border border-white/10 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className="w-full flex items-center justify-between gap-5 p-5 text-left"
                  >
                    <span className="text-gray-200 font-medium">
                      {faq.question || faq.ques}
                    </span>

                    {openFaq === index ? (
                      <ChevronUp className="text-[#C5A15A] shrink-0" />
                    ) : (
                      <ChevronDown className="text-[#C5A15A] shrink-0" />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="px-5 pb-5 text-gray-400 text-sm leading-7">
                      {faq.answer || faq.ans}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center text-sm">
              Contact our team for any property-related questions.
            </p>
          )}
        </div>

      </div>
    </section>
  );
};

export default PropertyOverview;
