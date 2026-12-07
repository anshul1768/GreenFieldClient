
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  User,
  Briefcase,
  MapPin,
  MessageSquare,
  Send,
  Loader2,
  Sparkles,
  Eye,
} from "lucide-react";

import api from "../../utils/axios";
import { toast } from "react-toastify";

const CreateTestimonial = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    location: "",
    rating: 5,
    review: "",
    isPublished: true,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRating = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.role.trim() ||
      !formData.location.trim() ||
      !formData.review.trim()
    ) {
      toast.error("Please fill all the fields.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        name: formData.name.trim(),
        role: formData.role.trim(),
        location: formData.location.trim(),
        review: formData.review.trim(),
      };

      await api.post(
        "/api/admin/create-testimonial",
        payload
      );

      toast.success("Testimonial created successfully!");

      setFormData({
        name: "",
        role: "",
        location: "",
        rating: 5,
        review: "",
        isPublished: true,
      });

      navigate("/");

    } catch (error) {
      console.error("Create testimonial error:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to create testimonial."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `
    w-full bg-[#151515] border border-[#333]
    rounded-xl px-4 py-3.5 pl-11
    text-white placeholder-gray-500
    outline-none transition-all duration-300
    focus:border-[#c5a15a]
    focus:ring-1 focus:ring-[#c5a15a]/30
  `;

  const labelClass =
    "block text-sm font-medium text-gray-300 mb-2";

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white p-4 sm:p-6 lg:p-8">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-xl border border-[#333]
            hover:border-[#c5a15a] hover:text-[#c5a15a] transition"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-[#c5a15a]" />

              <span className="text-xs uppercase tracking-[3px]
              text-[#c5a15a]">
                Green Field Admin
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold mt-1">
              Create Testimonial
            </h1>
          </div>

        </div>

        {/* Main Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#111] border border-[#292929]
          rounded-2xl overflow-hidden shadow-2xl"
        >

          {/* Form Heading */}
          <div className="p-5 sm:p-7 border-b border-[#292929]
          bg-gradient-to-r from-[#17140e] to-[#111]">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-[#c5a15a]/10
              border border-[#c5a15a]/30 flex items-center justify-center">

                <MessageSquare
                  className="text-[#c5a15a]"
                  size={24}
                />

              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-semibold">
                  Customer Feedback
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Add a new customer testimonial.
                </p>
              </div>

            </div>

          </div>

          <div className="p-5 sm:p-7 space-y-6">

            {/* Name */}
            <div>
              <label className={labelClass}>
                Customer Name *
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-[#c5a15a]"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* Role & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className={labelClass}>
                  Role / Designation *
                </label>

                <div className="relative">
                  <Briefcase
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-[#c5a15a]"
                  />

                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g. Business Owner"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Location *
                </label>

                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-[#c5a15a]"
                  />

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Chandigarh, India"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

            </div>

            {/* Rating */}
            <div>
              <label className={labelClass}>
                Customer Rating *
              </label>

              <div className="bg-[#151515] border border-[#333]
              rounded-xl p-4 sm:p-5">

                <div className="flex items-center gap-2 flex-wrap">

                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRating(star)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        size={30}
                        fill={
                          star <= formData.rating
                            ? "#c5a15a"
                            : "transparent"
                        }
                        stroke={
                          star <= formData.rating
                            ? "#c5a15a"
                            : "#666"
                        }
                      />
                    </button>
                  ))}

                  <span className="text-[#c5a15a] text-sm ml-2">
                    {formData.rating}/5
                  </span>

                </div>

                <p className="text-xs text-gray-500 mt-3">
                  Select a rating between 1 and 5 stars.
                </p>

              </div>
            </div>

            {/* Review */}
            <div>
              <label className={labelClass}>
                Customer Review *
              </label>

              <div className="relative">

                <MessageSquare
                  size={18}
                  className="absolute left-4 top-4
                  text-[#c5a15a]"
                />

                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Write the customer's experience..."
                  className={`${inputClass} pl-11 resize-none`}
                  required
                />

              </div>

              <p className="text-xs text-gray-500 mt-2 text-right">
                {formData.review.length} characters
              </p>

            </div>

            {/* Publish Status */}
            <div>
              <label className={labelClass}>
                Publication Status
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      isPublished: true,
                    }))
                  }
                  className={`p-4 rounded-xl border flex items-center
                  gap-3 transition ${
                    formData.isPublished
                      ? "border-[#c5a15a] bg-[#c5a15a]/10"
                      : "border-[#333] bg-[#151515]"
                  }`}
                >

                  <Eye
                    size={20}
                    className={
                      formData.isPublished
                        ? "text-[#c5a15a]"
                        : "text-gray-500"
                    }
                  />

                  <div className="text-left">
                    <p className="text-sm font-medium">
                      Published
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Visible on website
                    </p>
                  </div>

                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      isPublished: false,
                    }))
                  }
                  className={`p-4 rounded-xl border flex items-center
                  gap-3 transition ${
                    !formData.isPublished
                      ? "border-[#c5a15a] bg-[#c5a15a]/10"
                      : "border-[#333] bg-[#151515]"
                  }`}
                >

                  <MessageSquare
                    size={20}
                    className={
                      !formData.isPublished
                        ? "text-[#c5a15a]"
                        : "text-gray-500"
                    }
                  />

                  <div className="text-left">
                    <p className="text-sm font-medium">
                      Draft
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Hidden from website
                    </p>
                  </div>

                </button>

              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="p-5 sm:px-7 sm:py-6 border-t
          border-[#292929] flex flex-col-reverse
          sm:flex-row justify-end gap-3">

            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={loading}
              className="px-6 py-3 rounded-xl border
              border-[#444] text-gray-300 hover:bg-[#222]
              transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-xl bg-gradient-to-r
              from-[#c5a15a] to-[#a9853f] text-black
              font-semibold flex items-center justify-center
              gap-2 hover:brightness-110 transition
              disabled:opacity-60"
            >

              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Create Testimonial
                </>
              )}

            </button>

          </div>

        </form>

        <p className="text-center text-gray-600 text-xs mt-6">
          Green Field • Admin Management System
        </p>

      </div>
    </div>
  );
};

export default CreateTestimonial;
