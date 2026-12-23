
import { useEffect, useState } from "react";
import api from "../utils/axios";

const initialFormData = {
  customerName: "",
  customerPhone: "",
  customerEmail: "",
  projectInterested: "",
  budget: "",
  source: "website",
  status: "new",
  sessionId: null,
  consentToContact: false,
};

const FloatingSiteVisit = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState(initialFormData);

  // Common input styling
  const inputClass =
    "w-full rounded-xl border border-[#244c3a]/15 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-[#1c2922] placeholder:text-gray-400 caret-[#1c2922] outline-none focus:border-[#244c3a] focus:ring-1 focus:ring-[#244c3a]/20";

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);

        const response = await api.get("/api/public/getprojects");

        setProjects(response.data?.data || []);
      } catch (error) {
        console.error("Projects fetch error:", error);

        setErrorMessage(
          error.response?.data?.message ||
            "Unable to load projects. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Automatically open popup after scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsOpen(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialFormData);
    setErrorMessage("");
    setSuccessMessage("");
  };

  // Close modal with animation
  const closeModal = () => {
    if (isSubmitting || isClosing) return;

    setIsClosing(true);
  };

  // Remove modal after closing animation
  const handleAnimationEnd = (e) => {
    if (e.target === e.currentTarget && isClosing) {
      setIsOpen(false);
      setIsClosing(false);
      resetForm();
    }
  };

  // Submit site visit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setErrorMessage("");
    setSuccessMessage("");

    try {
      setIsSubmitting(true);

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

      // Close after success
      setTimeout(() => {
        setIsClosing(true);
      }, 2000);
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
    <>
      {/* Floating Button */}
      <button
        onClick={() => {
          setIsOpen(true);
          setIsClosing(false);
          setErrorMessage("");
          setSuccessMessage("");
        }}
        className="site-visit-button fixed bottom-6 right-5 z-[60] flex items-center gap-3 rounded-full bg-[#244c3a] px-5 py-4 text-sm font-semibold text-white shadow-2xl transition-all hover:-translate-y-1 hover:bg-[#142e23] sm:bottom-8 sm:right-8"
      >
        Book a Site Visit →
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          onClick={closeModal}
          className={`site-visit-overlay fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-3 py-3 backdrop-blur-sm sm:px-4 sm:py-6 ${
            isClosing ? "site-visit-overlay-close" : ""
          }`}
          onAnimationEnd={handleAnimationEnd}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`site-visit-modal relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#f7f7f2] p-4 shadow-2xl sm:max-h-[90vh] sm:p-8 ${
              isClosing ? "site-visit-modal-close" : ""
            }`}
          >
            {/* Close Button */}
            <div className="sticky top-0 z-30 -mx-4 -mt-4 mb-2 flex justify-end bg-[#f7f7f2] px-4 pt-2 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pt-4">
              <button
                type="button"
                onClick={closeModal}
                disabled={isSubmitting || isClosing}
                aria-label="Close site visit form"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#244c3a]/10 text-2xl leading-none text-[#244c3a] transition hover:bg-[#244c3a] hover:text-white disabled:opacity-40"
              >
                ×
              </button>
            </div>

            <span className="text-xs font-semibold tracking-[0.25em] text-[#244c3a]">
              GREEN FIELD REAL ESTATE
            </span>

            <h2 className="mt-2 font-serif text-2xl text-[#1c2922] sm:mt-3 sm:text-3xl">
              Book Your Site Visit
            </h2>

            <p className="mt-1 text-xs leading-5 text-[#6c776f] sm:mt-2 sm:text-sm sm:leading-6">
              Share your details and our team will get in touch with you.
            </p>

            {/* Success */}
            {successMessage && (
              <div className="mt-5 rounded-xl bg-green-100 p-3 text-sm text-green-800">
                {successMessage}
              </div>
            )}

            {/* Error */}
            {errorMessage && (
              <div className="mt-5 rounded-xl bg-red-100 p-3 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-5 space-y-3 sm:mt-7 sm:space-y-4"
            >
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#1c2922]">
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
                <label className="mb-2 block text-sm font-medium text-[#1c2922]">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  autoComplete="tel"
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#1c2922]">
                  Email Address
                </label>

                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className={inputClass}
                />
              </div>

              {/* Property */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#1c2922]">
                  Interested Property *
                </label>

                <select
                  name="projectInterested"
                  value={formData.projectInterested}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className={`${inputClass} disabled:opacity-60`}
                >
                  <option value="">
                    {isLoading
                      ? "Loading projects..."
                      : "Select a property"}
                  </option>

                  {projects.map((project) => (
                    <option
                      key={project._id}
                      value={project._id}
                    >
                      {project.propertyName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#1c2922]">
                  Your Budget
                </label>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select your budget</option>
                  <option value="Below 25 Lakhs">Below ₹25 Lakhs</option>
                  <option value="25-50 Lakhs">₹25 - 50 Lakhs</option>
                  <option value="50-75 Lakhs">₹50 - 75 Lakhs</option>
                  <option value="75 Lakhs - 1 Crore">
                    ₹75 Lakhs - 1 Crore
                  </option>
                  <option value="Above 1 Crore">Above ₹1 Crore</option>
                </select>
              </div>

              {/* Consent */}
              <label className="flex items-start gap-3 text-sm leading-6 text-[#6c776f]">
                <input
                  type="checkbox"
                  name="consentToContact"
                  checked={formData.consentToContact}
                  onChange={handleChange}
                  required
                  className="mt-1 h-4 w-4 accent-[#244c3a]"
                />

                <span>
                  I agree to be contacted by Green Field Real Estate
                  regarding my property enquiry.
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  isLoading ||
                  projects.length === 0
                }
                className="w-full rounded-full bg-[#244c3a] py-3 text-sm font-semibold text-white transition hover:bg-[#142e23] disabled:cursor-not-allowed disabled:opacity-60 sm:py-4"
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Submit Booking →"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingSiteVisit;
