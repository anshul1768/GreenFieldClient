
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  ImagePlus,
  Upload,
  X,
  MapPin,
  CalendarDays,
  FileText,
  Type,
  Loader2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import api from "../../utils/axios";
import { toast } from "react-toastify";

const CreateAwards = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    ceremonyName: "",
    location: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image size must be less than 10MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.ceremonyName.trim() ||
      !formData.location.trim() ||
      !formData.description.trim()
    ) {
      toast.error("Please fill all the fields.");
      return;
    }

    if (!image) {
      toast.error("Please upload an award image.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title.trim());
      data.append("ceremonyName", formData.ceremonyName.trim());
      data.append("location", formData.location.trim());
      data.append("description", formData.description.trim());
      data.append("image", image);

      const response = await api.post(
        "/api/admin/create-awards",
        data
      );

      toast.success("Award created successfully!");

      setFormData({
        title: "",
        ceremonyName: "",
        location: "",
        description: "",
      });

      removeImage();

      navigate("/admin/awards");

    } catch (error) {
      console.error("Create award error:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to create award."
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate(-1)}
              className="p-2.5 rounded-xl border border-[#333]
              hover:border-[#c5a15a] hover:text-[#c5a15a] transition"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#c5a15a]" />
                <span className="text-xs uppercase tracking-[3px] text-[#c5a15a]">
                  Green Field Admin
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-semibold mt-1">
                Create Award
              </h1>
            </div>

          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
            <Award className="text-[#c5a15a]" size={20} />
            Recognition & Achievements
          </div>

        </div>

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#111111] border border-[#292929]
          rounded-2xl overflow-hidden shadow-2xl"
        >

          {/* Form Heading */}
          <div className="p-5 sm:p-7 border-b border-[#292929]
          bg-gradient-to-r from-[#17140e] to-[#111111]">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-[#c5a15a]/10
              border border-[#c5a15a]/30 flex items-center justify-center">
                <Award className="text-[#c5a15a]" size={25} />
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-semibold">
                  Award Information
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Add a new achievement to Green Field.
                </p>
              </div>

            </div>

          </div>

          <div className="p-5 sm:p-7 space-y-6">

            {/* Title */}
            <div>
              <label className={labelClass}>
                Award Title *
              </label>

              <div className="relative">
                <Type
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a15a]"
                />

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Best Real Estate Developer"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* Ceremony & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className={labelClass}>
                  Ceremony Name *
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a15a]"
                  />

                  <input
                    type="text"
                    name="ceremonyName"
                    value={formData.ceremonyName}
                    onChange={handleChange}
                    placeholder="e.g. Excellence Awards 2026"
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
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a15a]"
                  />

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. New Delhi, India"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>
                Description *
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-[#c5a15a]"
                />

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write about this achievement..."
                  className={`${inputClass} resize-none pl-11`}
                  required
                />
              </div>

              <p className="text-xs text-gray-500 mt-2 text-right">
                {formData.description.length} characters
              </p>
            </div>

            {/* Image Upload */}
            <div>
              <label className={labelClass}>
                Award Image *
              </label>

              {!preview ? (

                <label
                  className="flex flex-col items-center justify-center
                  min-h-[190px] border-2 border-dashed border-[#444]
                  rounded-2xl cursor-pointer bg-[#151515]
                  hover:border-[#c5a15a] hover:bg-[#c5a15a]/5
                  transition-all duration-300 p-6 text-center"
                >
                  <div className="w-14 h-14 rounded-full
                  bg-[#c5a15a]/10 flex items-center justify-center mb-3">
                    <ImagePlus size={26} className="text-[#c5a15a]" />
                  </div>

                  <p className="text-white font-medium">
                    Click to upload award image
                  </p>

                  <p className="text-gray-500 text-sm mt-2">
                    PNG, JPG, WEBP (Maximum 10MB)
                  </p>

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

              ) : (

                <div className="relative rounded-2xl overflow-hidden
                border border-[#c5a15a]/40 bg-[#151515]">

                  <img
                    src={preview}
                    alt="Award preview"
                    className="w-full max-h-[350px] object-contain p-3"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-3 right-3 p-2
                    bg-red-500 text-white rounded-full
                    hover:bg-red-600 transition"
                  >
                    <X size={18} />
                  </button>

                  <div className="px-4 py-3 border-t border-[#333]
                  flex items-center justify-between gap-3">

                    <span className="text-sm text-gray-300 truncate">
                      {image?.name}
                    </span>

                    <label className="text-sm text-[#c5a15a]
                    cursor-pointer hover:text-[#e2c17e] flex
                    items-center gap-2 shrink-0">
                      <Upload size={15} />
                      Change

                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>

                  </div>

                </div>

              )}
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-5 sm:px-7 sm:py-6 border-t border-[#292929]
          flex flex-col-reverse sm:flex-row justify-end gap-3">

            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={loading}
              className="px-6 py-3 rounded-xl border border-[#444]
              text-gray-300 hover:bg-[#222] transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-xl bg-gradient-to-r
              from-[#c5a15a] to-[#a9853f]
              text-black font-semibold flex items-center
              justify-center gap-2 hover:brightness-110
              transition disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Award size={18} />
                  Create Award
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

export default CreateAwards;
