
import { useState } from "react";
import api from "../utils/axios";

const initialFormData = {
  customerName: "",
  customerPhone: "",
  customerEmail: "",
  budget: "",
  source: "website",
  status: "new",
  sessionId: null,
};

const SiteVisitForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const inputClass =
    "w-full rounded-xl border border-[#C5A15A]/20 bg-[#101010] px-4 py-3.5 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#C5A15A] focus:ring-1 focus:ring-[#C5A15A]/30";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const payload = {
        ...formData,
        source: "website",
        status: "new",
        sessionId: null,
      };

      const response = await api.post(
        "/api/user/site_visit",
        payload
      );

      setSuccessMessage(
        response.data?.message ||
          "Your site visit has been booked successfully!"
      );

      setFormData(initialFormData);
    } catch (error) {
      console.error("Site visit booking error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#0B0B0B] px-4 py-16 sm:py-24">

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-14 text-center">

          <span className="text-xs font-semibold tracking-[0.4em] text-[#C5A15A]">
            GREEN FIELD REAL ESTATE
          </span>

          <div className="mx-auto mt-5 h-px w-20 bg-[#C5A15A]" />

          <h1 className="mt-6 font-serif text-3xl text-[#F5F5F0] sm:text-5xl">
            Schedule Your Site Visit
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A6A6A0] sm:text-base">
            Discover a place where luxury meets comfort.
            Book your exclusive property visit with Green Field.
          </p>

        </div>

        {/* Main Layout */}
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-[#C5A15A]/20 bg-[#101010] shadow-2xl lg:grid-cols-5">

          {/* Left Section */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#101010] p-7 sm:p-10 lg:col-span-2">

            {/* Decorative gold border */}
            <div className="absolute left-0 top-0 h-full w-1 bg-[#C5A15A]" />

            <div className="relative z-10">

              <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A15A]">
                EXCLUSIVE EXPERIENCE
              </span>

              <h2 className="mt-7 font-serif text-3xl leading-tight text-white sm:text-4xl">
                Your Dream Property Awaits.
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#A6A6A0]">
                Take the first step towards your dream property.
                Visit Green Field and experience the difference
                yourself.
              </p>

            </div>

            <div className="relative z-10 mt-14 space-y-8">

              {/* Location */}
              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/30 text-[#C5A15A]">
                  <span>01</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Prime Location
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#A6A6A0]">
                    Near KFC Hazaratpur Tundla, Firozabad
                  </p>
                </div>

              </div>

              {/* Property */}
              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/30 text-[#C5A15A]">
                  <span>02</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Explore Green Field
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#A6A6A0]">
                    Experience the property and its surroundings.
                  </p>
                </div>

              </div>

              {/* Assistance */}
              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/30 text-[#C5A15A]">
                  <span>03</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Personal Assistance
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#A6A6A0]">
                    Our team will assist you throughout your visit.
                  </p>
                </div>

              </div>

            </div>

            <div className="relative z-10 mt-14 border-t border-[#C5A15A]/20 pt-6">

              <p className="text-xs tracking-[0.2em] text-[#C5A15A]">
                GREEN FIELD
              </p>

              <p className="mt-2 text-xs tracking-wider text-[#777]">
                A PLACE TO CALL HOME
              </p>

            </div>

          </div>

          {/* Right Form */}
          <div className="p-6 sm:p-10 lg:col-span-3">

            <div className="mb-8">

              <span className="text-xs font-semibold tracking-[0.25em] text-[#C5A15A]">
                BOOK AN APPOINTMENT
              </span>

              <h2 className="mt-3 font-serif text-3xl text-white">
                Book Your Visit
              </h2>

              <p className="mt-3 text-sm text-[#A6A6A0]">
                Fill in your details and our team will contact you.
              </p>

            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                {errorMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Name */}
              <div>

                <label className="mb-2 block text-sm font-medium text-[#E5E5E0]">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  minLength={3}
                  autoComplete="name"
                  className={inputClass}
                />

              </div>

              {/* Phone */}
              <div>

                <label className="mb-2 block text-sm font-medium text-[#E5E5E0]">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleChange}
                  placeholder="Enter your 10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  autoComplete="tel"
                  className={inputClass}
                />

              </div>

              {/* Email */}
              <div>

                <label className="mb-2 block text-sm font-medium text-[#E5E5E0]">
                  Email Address
                  <span className="ml-2 text-xs text-[#777]">
                    (Optional)
                  </span>
                </label>

                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  className={inputClass}
                />

              </div>

              {/* Budget */}
              <div>

                <label className="mb-2 block text-sm font-medium text-[#E5E5E0]">
                  Your Budget
                  <span className="ml-2 text-xs text-[#777]">
                    (Optional)
                  </span>
                </label>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer`}
                >

                  <option value="">Select your budget</option>

                  <option value="Below 25 Lakhs">
                    Below ₹25 Lakhs
                  </option>

                  <option value="25-50 Lakhs">
                    ₹25 - 50 Lakhs
                  </option>

                  <option value="50-75 Lakhs">
                    ₹50 - 75 Lakhs
                  </option>

                  <option value="75 Lakhs - 1 Crore">
                    ₹75 Lakhs - 1 Crore
                  </option>

                  <option value="Above 1 Crore">
                    Above ₹1 Crore
                  </option>

                </select>

              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full rounded-full border border-[#C5A15A] bg-[#C5A15A] py-4 text-sm font-semibold tracking-wide text-[#0B0B0B] transition-all duration-300 hover:bg-transparent hover:text-[#C5A15A] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Book My Site Visit →"}
              </button>

              <p className="text-center text-xs leading-6 text-[#777]">
                By submitting this form, you agree to be contacted
                by our team regarding your site visit.
              </p>

            </form>

          </div>

        </div>

        {/* Footer */}
        <p className="mt-10 text-center text-xs tracking-wider text-[#777]">
          © {new Date().getFullYear()} GREEN FIELD REAL ESTATE.
          ALL RIGHTS RESERVED.
        </p>

      </div>

    </section>
  );
};

export default SiteVisitForm;
