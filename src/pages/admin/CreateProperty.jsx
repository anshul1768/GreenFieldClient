
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Building2,
  MapPin,
  ImagePlus,
  Plus,
  Trash2,
  X,
  CheckCircle2,
  Train,
  Plane,
  TrainFront,
  HelpCircle,
  IndianRupee,
  Ruler,
  Upload,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../utils/axios";

const CreateProperty = () => {
  const [formData, setFormData] = useState({
    propertyName: "",
    propertyPrice: "",
    propertyType: "",
    propertySize: "",
    propertyLocation: "",
    status: "Available",
    amenities: [],
    faqs: [],
    connectivity: [],
  });

  const [thumbnail, setThumbnail] = useState(null);
  const [images, setImages] = useState([]);

  const [amenity, setAmenity] = useState("");
  const [faq, setFaq] = useState({
    question: "",
    answer: "",
  });

  const [connectivity, setConnectivity] = useState({
    way: "railway",
    symbol: "check-circle",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Image preview URLs
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [imagePreviews, setImagePreviews] = useState([]);

  const primary = "#C5A15A";

  const inputClass =
    "w-full min-h-[46px] rounded-xl border border-[#38362E] bg-[#151512] px-4 py-3 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#77746B] focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#D8D3C8]";

  const sectionClass =
    "rounded-2xl border border-[#33312A] bg-[#1C1B17] p-4 shadow-sm sm:p-6";

  // Basic input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Thumbnail preview
  useEffect(() => {
    if (!thumbnail) {
      setThumbnailPreview("");
      return;
    }

    const url = URL.createObjectURL(thumbnail);
    setThumbnailPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [thumbnail]);

  // Multiple image previews
  useEffect(() => {
  const previews = images.map((image) => ({
    file: image.file,
    name: image.name,
    url: URL.createObjectURL(image.file),
  }));

  setImagePreviews(previews);

  return () => {
    previews.forEach((item) => URL.revokeObjectURL(item.url));
  };
}, [images]);

  // Add Amenity
  const addAmenity = () => {
    if (!amenity.trim()) return;

    const exists = formData.amenities.some(
      (item) =>
        item.name.toLowerCase() === amenity.trim().toLowerCase()
    );

    if (exists) return;

    setFormData((prev) => ({
      ...prev,
      amenities: [
        ...prev.amenities,
        {
          name: amenity.trim(),
          icon: "check-circle",
        },
      ],
    }));

    setAmenity("");
  };

  // Remove Amenity
  const removeAmenity = (index) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.filter(
        (_, i) => i !== index
      ),
    }));
  };

  // Add FAQ
  const addFaq = () => {
    if (!faq.question.trim() || !faq.answer.trim()) return;

    setFormData((prev) => ({
      ...prev,
      faqs: [...prev.faqs, faq],
    }));

    setFaq({
      question: "",
      answer: "",
    });
  };

  // Remove FAQ
  const removeFaq = (index) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

  // Add Connectivity
  const addConnectivity = () => {
    const exists = formData.connectivity.some(
      (item) => item.way === connectivity.way
    );

    if (exists) return;

    setFormData((prev) => ({
      ...prev,
      connectivity: [
        ...prev.connectivity,
        connectivity,
      ],
    }));
  };

  // Remove Connectivity
  const removeConnectivity = (index) => {
    setFormData((prev) => ({
      ...prev,
      connectivity: prev.connectivity.filter(
        (_, i) => i !== index
      ),
    }));
  };

  // Thumbnail validation
  const handleThumbnail = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid thumbnail image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Thumbnail size must be below 5MB.");
      return;
    }

    setError("");
    setThumbnail(file);
  };

  // Multiple image validation
  
  // Multiple image validation
  const handleImages = (files) => {
    const selected = Array.from(files || []);

    const validFiles = selected.filter(
      (file) =>
        file.type.startsWith("image/") &&
        file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length !== selected.length) {
      setError("Some images were skipped. Use images below 5MB.");
    } else {
      setError("");
    }

    setImages((prev) => [
      ...prev,
      ...validFiles.map((file) => ({
        file,
        name: "",
      })),
    ]);
  };

  // Image name update function
  const handleImageName = (index, value) => {
    setImages((prev) =>
      prev.map((image, i) =>
        i === index ? { ...image, name: value } : image
      )
    );
  };

  // Remove selected image
  const removeImage = (index) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Submit Property
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!thumbnail) {
      setError("Please upload a property thumbnail.");
      return;
    }

    if (!images.length) {
      setError("Please upload at least one property image.");
      return;
    }
    if (images.some((image) => !image.name.trim())) {
  setError("Please enter a name for every property image.");
  return;
}

    if (!formData.propertyName.trim() ||
        !formData.propertyLocation.trim()) {
      setError("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

// Basic information
data.append("propertyName", formData.propertyName);
data.append("propertyPrice", formData.propertyPrice);
data.append("propertyType", formData.propertyType);
data.append("propertySize", formData.propertySize);
data.append("propertyLocation", formData.propertyLocation);
data.append("status", formData.status);

// JSON fields
data.append("amenities", JSON.stringify(formData.amenities));
data.append("faqs", JSON.stringify(formData.faqs));
data.append("connectivity", JSON.stringify(formData.connectivity));

// Images - names must match Multer
data.append("thumbnail", thumbnail);

images.forEach((image) => {
  data.append("images", image.file);
});

data.append(
  "imageNames",
  JSON.stringify(images.map((image) => image.name.trim()))
);

      // Change endpoint according to your backend route.
      const response = await api.post(
        "/api/admin/project/create-property",
        data
      );

      setSuccess(
        response.data.message || "Property created successfully!"
      );

      // Reset form
      setFormData({
        propertyName: "",
        propertyPrice: "",
        propertyType: "",
        propertySize: "",
        propertyLocation: "",
        status: "Available",
        amenities: [],
        faqs: [],
        connectivity: [],
      });

      setThumbnail(null);
      setImages([]);
      setAmenity("");
      setFaq({ question: "", answer: "" });

      setConnectivity({
        way: "railway",
        symbol: "check-circle",
      });

      window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (err) {
      console.error("Create Property Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create property. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#11110F] text-[#F5F0E6]">

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        {/* Header */}
        <div className="mb-7">

          <Link
            to="/admin/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#A6A39A] transition hover:text-[#D6B875]"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#D6B875]">
                <Building2 size={17} />
                Property Management
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Create Property
              </h1>

              <p className="mt-2 text-sm text-[#A6A39A]">
                Add a new property to your real estate portfolio.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#33312A] bg-[#1C1B17] px-4 py-3">
              <CheckCircle2 size={18} className="text-[#D6B875]" />
              <span className="text-sm font-medium text-[#C2BDB2]">
                New Listing
              </span>
            </div>

          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
            <CheckCircle2 size={19} className="shrink-0" />
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            <HelpCircle size={19} className="shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Basic Information */}
          <section className={sectionClass}>

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#C5A15A]/10 p-3 text-[#D6B875]">
                <Building2 size={21} />
              </div>

              <div>
                <h2 className="font-semibold sm:text-lg">
                  Basic Information
                </h2>
                <p className="text-xs text-[#A6A39A] sm:text-sm">
                  Enter the essential property details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div className="md:col-span-2">
                <label className={labelClass}>
                  Property Name *
                </label>

                <input
                  type="text"
                  name="propertyName"
                  value={formData.propertyName}
                  onChange={handleChange}
                  placeholder="e.g. Green Valley Residency"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Property Price (₹) *
                </label>

                <div className="relative">
                  <IndianRupee
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77746B]"
                  />

                  <input
                    type="number"
                    name="propertyPrice"
                    value={formData.propertyPrice}
                    onChange={handleChange}
                    min="0"
                    placeholder="Enter property price"
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Property Type *
                </label>

                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select property type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="House">House</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Property Size *
                </label>

                <div className="relative">
                  <Ruler
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77746B]"
                  />

                  <input
                    type="text"
                    name="propertySize"
                    value={formData.propertySize}
                    onChange={handleChange}
                    placeholder="e.g. 2500 sq.ft"
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Property Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Available">Available</option>
                  <option value="Not available">Not available</option>
                </select>
              </div>

            </div>
          </section>

          {/* Location */}
          <section className={sectionClass}>

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#C5A15A]/10 p-3 text-[#D6B875]">
                <MapPin size={21} />
              </div>

              <div>
                <h2 className="font-semibold sm:text-lg">
                  Property Location
                </h2>
                <p className="text-xs text-[#A6A39A] sm:text-sm">
                  Where is this property located?
                </p>
              </div>
            </div>

            <label className={labelClass}>
              Complete Address *
            </label>

            <textarea
              name="propertyLocation"
              value={formData.propertyLocation}
              onChange={handleChange}
              rows={4}
              placeholder="Enter complete property address, locality, city and state..."
              className={`${inputClass} resize-none`}
              required
            />

          </section>

          {/* Property Images */}
          <section className={sectionClass}>

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#C5A15A]/10 p-3 text-[#D6B875]">
                <ImagePlus size={21} />
              </div>

              <div>
                <h2 className="font-semibold sm:text-lg">
                  Property Images
                </h2>
                <p className="text-xs text-[#A6A39A] sm:text-sm">
                  Upload high-quality property photographs.
                </p>
              </div>
            </div>

            {/* Thumbnail */}
            <div className="mb-7">
              <label className={labelClass}>
                Property Thumbnail *
              </label>

              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#38362E] bg-[#151512] transition hover:border-[#244c3a] hover:bg-[#22211C]">

                {thumbnailPreview ? (
                  <img
                    src={thumbnailPreview}
                    alt="Property thumbnail"
                    className="h-56 w-full object-cover"
                  />
                ) : (
                  <>
                    <div className="mb-3 rounded-full bg-[#C5A15A]/10 p-4 text-[#D6B875]">
                      <Upload size={25} />
                    </div>

                    <p className="text-sm font-semibold text-[#D8D3C8]">
                      Click to upload thumbnail
                    </p>

                    <p className="mt-1 text-xs text-[#77746B]">
                      PNG, JPG or WEBP (Max 5MB)
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleThumbnail(e.target.files?.[0])
                  }
                />
              </label>

              {thumbnail && (
                <button
                  type="button"
                  onClick={() => setThumbnail(null)}
                  className="mt-3 text-sm font-medium text-red-400"
                >
                  Remove Thumbnail
                </button>
              )}
            </div>

            {/* Multiple Images */}
            <div>
              <label className={labelClass}>
                Additional Property Images *
              </label>

              <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#38362E] bg-[#151512] p-5 transition hover:border-[#244c3a]">
                <Plus size={25} className="mb-2 text-[#D6B875]" />

                <p className="text-sm font-medium text-[#D8D3C8]">
                  Add Property Images
                </p>

                <p className="mt-1 text-xs text-[#77746B]">
                  Select multiple images
                </p>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    handleImages(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>

              {imagePreviews.length > 0 && (
  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {imagePreviews.map((item, index) => (
      <div
        key={`${item.file.name}-${index}`}
        className="overflow-hidden rounded-xl border border-[#38362E] bg-[#151512]"
      >
        <div className="relative">
          <img
            src={item.url}
            alt={item.name || `Property image ${index + 1}`}
            className="h-44 w-full object-cover"
          />

          <button
            type="button"
            onClick={() => removeImage(index)}
            className="absolute right-2 top-2 rounded-full bg-red-500/100 p-2 text-white hover:bg-red-400"
          >
            <X size={15} />
          </button>
        </div>

        <div className="p-3">
          <label className={labelClass}>
            Image Name *
          </label>

          <input
            type="text"
            value={item.name}
            onChange={(e) => handleImageName(index, e.target.value)}
            placeholder="e.g. Gym, Swimming Pool, Garden"
            className={inputClass}
          />
        </div>
      </div>
    ))}
  </div>
)}
            </div>

          </section>

          {/* Amenities */}
          <section className={sectionClass}>

            <div className="mb-6">
              <h2 className="font-semibold sm:text-lg">
                Amenities
              </h2>
              <p className="mt-1 text-xs text-[#A6A39A] sm:text-sm">
                Add facilities available in the property.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={amenity}
                onChange={(e) => setAmenity(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addAmenity();
                  }
                }}
                placeholder="e.g. Swimming Pool, Gym, Security"
                className={inputClass}
              />

              <button
                type="button"
                onClick={addAmenity}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-6 text-sm font-medium text-[#171510] transition hover:bg-[#D6B875]"
              >
                <Plus size={17} />
                Add
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {formData.amenities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-full border border-[#244c3a]/10 bg-[#C5A15A]/10 px-4 py-2 text-sm text-[#D6B875]"
                >
                  <CheckCircle2 size={15} />
                  {item.name}

                  <button
                    type="button"
                    onClick={() => removeAmenity(index)}
                    className="ml-1 text-red-400"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}

              {formData.amenities.length === 0 && (
                <p className="text-sm text-[#77746B]">
                  No amenities added yet.
                </p>
              )}
            </div>

          </section>

          {/* FAQs */}
          <section className={sectionClass}>

            <div className="mb-6">
              <h2 className="font-semibold sm:text-lg">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-xs text-[#A6A39A] sm:text-sm">
                Add questions and answers about the property.
              </p>
            </div>

            <div className="space-y-4 rounded-xl bg-[#151512] p-4">

              <div>
                <label className={labelClass}>
                  Question
                </label>

                <input
                  value={faq.question}
                  onChange={(e) =>
                    setFaq((prev) => ({
                      ...prev,
                      question: e.target.value,
                    }))
                  }
                  placeholder="Enter question"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Answer
                </label>

                <textarea
                  rows={3}
                  value={faq.answer}
                  onChange={(e) =>
                    setFaq((prev) => ({
                      ...prev,
                      answer: e.target.value,
                    }))
                  }
                  placeholder="Enter answer"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="button"
                onClick={addFaq}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-5 text-sm font-semibold text-[#171510]"
              >
                <Plus size={16} />
                Add FAQ
              </button>

            </div>

            <div className="mt-5 space-y-3">
              {formData.faqs.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[#33312A] p-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F0E6]">
                      {item.question}
                    </p>

                    <p className="mt-2 break-words text-sm text-[#A6A39A]">
                      {item.answer}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFaq(index)}
                    className="shrink-0 rounded-lg p-2 text-red-400 hover:bg-red-500/100/10"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>

          </section>

          {/* Connectivity */}
          <section className={sectionClass}>

            <div className="mb-6">
              <h2 className="font-semibold sm:text-lg">
                Connectivity
              </h2>
              <p className="mt-1 text-xs text-[#A6A39A] sm:text-sm">
                Add nearby transportation facilities.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <select
                value={connectivity.way}
                onChange={(e) =>
                  setConnectivity((prev) => ({
                    ...prev,
                    way: e.target.value,
                  }))
                }
                className={inputClass}
              >
                <option value="railway">Railway Station</option>
                <option value="airport">Airport</option>
                <option value="metro">Metro Station</option>
              </select>

              <button
                type="button"
                onClick={addConnectivity}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-6 text-sm font-semibold text-[#171510]"
              >
                <Plus size={17} />
                Add
              </button>

            </div>

            <div className="mt-5 space-y-3">

              {formData.connectivity.map((item, index) => {
                const Icon =
                  item.way === "railway"
                    ? Train
                    : item.way === "airport"
                      ? Plane
                      : TrainFront;

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-[#33312A] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#C5A15A]/10 p-2 text-[#D6B875]">
                        <Icon size={19} />
                      </div>

                      <span className="text-sm font-medium capitalize">
                        {item.way}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeConnectivity(index)}
                      className="rounded-lg p-2 text-red-400 hover:bg-red-500/100/10"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                );
              })}

              {formData.connectivity.length === 0 && (
                <p className="text-sm text-[#77746B]">
                  No connectivity information added.
                </p>
              )}

            </div>

          </section>

          {/* Submit Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#33312A] pt-5 sm:flex-row sm:justify-end">

            <Link
              to="/admin/dashboard"
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-[#38362E] bg-[#1C1B17] px-7 text-sm font-medium text-[#C2BDB2] transition hover:bg-[#151512]"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-8 text-sm font-semibold text-[#171510] shadow-sm transition hover:bg-[#D6B875] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Property...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Create Property
                </>
              )}
            </button>

          </div>

        </form>

        {/* Footer */}
        <footer className="mt-10 border-t border-[#33312A] py-6 text-center text-xs text-[#77746B]">
          © {new Date().getFullYear()} Green Field Real Estate. All rights reserved.
        </footer>

      </main>
    </div>
  );

}
export default CreateProperty;
