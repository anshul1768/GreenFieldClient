
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  RefreshCw,
  ImagePlus,
  X,
  Plus,
  Trash2,
  Building2,
  MapPin,
  IndianRupee,
  Images,
  HelpCircle,
  Wifi,
} from "lucide-react";

import api from "../../utils/axios";

const initialForm = {
  propertyName: "",
  propertySize: "",
  propertyLocation: "",
  propertyPrice: "",
  propertyType: "Apartment",
  status: "Available",
};

const EditProperty = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  const [thumbnail, setThumbnail] = useState(null);
  const [existingThumbnail, setExistingThumbnail] = useState(null);
  const [removeThumbnail, setRemoveThumbnail] = useState(false);

  const [newImages, setNewImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  const [amenities, setAmenities] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [connectivity, setConnectivity] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch property details
  const fetchProperty = async () => {
    try {
      setLoading(true);
      setError("");
      console.log(id);
      const response = await api.get(`/api/admin/properties/${id}`);

      const property = response.data.data;

      if (!property) {
        throw new Error("Property not found.");
      }

      setForm({
        propertyName: property.propertyName || "",
        propertySize: property.propertySize || "",
        propertyLocation: property.propertyLocation || "",
        propertyPrice: property.propertyPrice ?? "",
        propertyType: property.propertyType || "Apartment",
        status: property.status || "Available",
      });

      setExistingThumbnail(property.propertyThumbnail || null);
      setExistingImages(property.propertyImages || []);

      setAmenities(
        (property.amenities || []).map((item) => ({
          name: item.name || "",
          icon: item.icon || "",
        }))
      );

      setFaqs(
        (property.faqs || []).map((item) => ({
          question: item.question || "",
          answer: item.answer || "",
        }))
      );

      setConnectivity(
        (property.connectivity || []).map((item) => ({
          way: item.way || "railway",
          symbol: item.symbol || "",
        }))
      );
    } catch (err) {
      console.error("Fetch Property Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load property."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [id]);

  // Basic input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Thumbnail handler
  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setThumbnail(file);
    setRemoveThumbnail(false);
  };

  // Gallery image handler
  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []);

    if (existingImages.length + newImages.length + files.length > 9) {
      setError("You can upload a maximum of 9 gallery images.");
      e.target.value = "";
      return;
    }

    const validFiles = files.filter((file) =>
      ["image/jpeg", "image/png", "image/webp"].includes(file.type)
    );

    if (validFiles.length !== files.length) {
      setError("Only JPG, PNG and WEBP images are allowed.");
    } else {
      setError("");
    }

    setNewImages((prev) => [...prev, ...validFiles]);

    e.target.value = "";
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const removeNewImage = (index) => {
    setNewImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Amenities handlers
  const addAmenity = () => {
    setAmenities((prev) => [
      ...prev,
      { name: "", icon: "" },
    ]);
  };

  const updateAmenity = (index, field, value) => {
    setAmenities((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const removeAmenity = (index) => {
    setAmenities((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // FAQ handlers
  const addFaq = () => {
    setFaqs((prev) => [
      ...prev,
      { question: "", answer: "" },
    ]);
  };

  const updateFaq = (index, field, value) => {
    setFaqs((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const removeFaq = (index) => {
    setFaqs((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Connectivity handlers
  const addConnectivity = () => {
    setConnectivity((prev) => [
      ...prev,
      { way: "railway", symbol: "" },
    ]);
  };

  const updateConnectivity = (index, field, value) => {
    setConnectivity((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const removeConnectivity = (index) => {
    setConnectivity((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Submit updated property
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (!form.propertyName.trim() || !form.propertyLocation.trim()) {
        setError("Property name and location are required.");
        return;
      }

      if (!thumbnail && !existingThumbnail && !removeThumbnail) {
        setError("Please upload a property thumbnail.");
        return;
      }

      const formData = new FormData();

      formData.append("propertyName", form.propertyName.trim());
      formData.append("propertySize", form.propertySize);
      formData.append("propertyLocation", form.propertyLocation.trim());
      formData.append("propertyPrice", form.propertyPrice);
      formData.append("propertyType", form.propertyType);
      formData.append("status", form.status);

      // Existing gallery images retained after editing
      formData.append(
        "existingImages",
        JSON.stringify(existingImages)
      );

      // Thumbnail
      formData.append(
        "removeThumbnail",
        String(removeThumbnail)
      );

      if (thumbnail) {
        formData.append("thumbnail", thumbnail);
      }

      // New gallery images
      newImages.forEach((image) => {
        formData.append("images", image);
      });

      // Other property details
      formData.append("amenities", JSON.stringify(amenities));
      formData.append("faqs", JSON.stringify(faqs));
      formData.append("connectivity", JSON.stringify(connectivity));

      const response = await api.patch(
        `/api/admin/properties/${id}/edit`,
        formData
      );

      setSuccess(
        response.data.message || "Property updated successfully."
      );

      await fetchProperty();

      setThumbnail(null);
      setNewImages([]);
      setRemoveThumbnail(false);
    } catch (err) {
      console.error("Update Property Error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to update property."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#11110F]">
        <RefreshCw className="animate-spin text-[#C5A15A]" size={30} />
      </div>
    );
  }

  if (error && !form.propertyName) {
    return (
      <div className="min-h-screen bg-[#11110F] p-6">
        <button
          onClick={() => navigate("/admin/properties")}
          className="mb-5 flex items-center gap-2 text-sm font-medium text-[#C5A15A]"
        >
          <ArrowLeft size={18} />
          Back to Properties
        </button>

        <div className="rounded-xl border border-red-900/60 bg-red-950/30 p-5 text-red-400">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#11110F] p-4 text-[#F5F0E6] sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={() => navigate("/admin/properties")}
            className="mb-3 flex items-center gap-2 text-sm font-medium text-[#C5A15A] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to Properties
          </button>

          <h1 className="text-2xl font-semibold sm:text-3xl">
            Edit Property
          </h1>

          <p className="mt-2 text-sm text-[#A6A39A]">
            View and update your property information.
          </p>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-900/60 bg-red-950/30 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-5 rounded-xl border border-emerald-900/60 bg-emerald-950/30 p-4 text-sm text-emerald-400">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Basic Information */}
        <section className="rounded-2xl border border-[#3A3529] bg-[#1C1B17] p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#2A261D] p-3 text-[#C5A15A]">
              <Building2 size={21} />
            </div>

            <div>
              <h2 className="font-semibold">Basic Information</h2>
              <p className="text-sm text-[#A6A39A]">
                General property details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Property Name *
              </label>
              <input
                name="propertyName"
                value={form.propertyName}
                onChange={handleChange}
                required
                placeholder="Enter property name"
                className="w-full rounded-xl border border-[#3A3529] bg-[#151512] px-4 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Property Location *
              </label>
              <div className="flex items-center rounded-xl border border-[#3A3529] px-3 focus-within:border-[#C5A15A]">
                <MapPin size={17} className="text-[#8F8A7F]" />
                <input
                  name="propertyLocation"
                  value={form.propertyLocation}
                  onChange={handleChange}
                  required
                  placeholder="Enter location"
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Property Size
              </label>
              <input
                name="propertySize"
                value={form.propertySize}
                onChange={handleChange}
                placeholder="e.g. 2000 Sq. Ft."
                className="w-full rounded-xl border border-[#3A3529] bg-[#151512] px-4 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Property Price
              </label>
              <div className="flex items-center rounded-xl border border-[#3A3529] px-3 focus-within:border-[#C5A15A]">
                <IndianRupee size={17} className="text-[#8F8A7F]" />
                <input
                  type="number"
                  min="0"
                  name="propertyPrice"
                  value={form.propertyPrice}
                  onChange={handleChange}
                  placeholder="Enter price"
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Property Type
              </label>
              <select
                name="propertyType"
                value={form.propertyType}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#3A3529] bg-[#151512] px-4 py-3 text-sm text-[#F5F0E6] outline-none focus:border-[#C5A15A]"
              >
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Availability Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#3A3529] bg-[#151512] px-4 py-3 text-sm text-[#F5F0E6] outline-none focus:border-[#C5A15A]"
              >
                <option value="Available">Available</option>
                <option value="Not available">Not available</option>
              </select>
            </div>

          </div>
        </section>

        {/* Property Images */}
        <section className="rounded-2xl border border-[#3A3529] bg-[#1C1B17] p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#2A261D] p-3 text-[#C5A15A]">
              <Images size={21} />
            </div>

            <div>
              <h2 className="font-semibold">Property Images</h2>
              <p className="text-sm text-[#A6A39A]">
                Manage thumbnail and gallery images
              </p>
            </div>
          </div>

          {/* Thumbnail */}
          <div className="mb-7">
            <label className="mb-3 block text-sm font-medium">
              Property Thumbnail
            </label>

            <div className="flex flex-wrap items-start gap-4">
              {thumbnail ? (
                <div className="relative">
                  <img
                    src={URL.createObjectURL(thumbnail)}
                    alt="New thumbnail"
                    className="h-36 w-48 rounded-xl border border-[#3A3529] object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setThumbnail(null)}
                    className="absolute -right-2 -top-2 rounded-full bg-red-950/300 p-1 text-[#11110F]"
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : existingThumbnail && !removeThumbnail ? (
                <div className="relative">
                  <img
                    src={existingThumbnail.url}
                    alt="Current thumbnail"
                    className="h-36 w-48 rounded-xl border border-[#3A3529] object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setRemoveThumbnail(true);
                      setExistingThumbnail(null);
                    }}
                    className="absolute -right-2 -top-2 rounded-full bg-red-950/300 p-1 text-[#11110F]"
                  >
                    <X size={15} />
                  </button>
                  <p className="mt-2 text-xs text-[#A6A39A]">
                    Current thumbnail
                  </p>
                </div>
              ) : (
                <label className="flex h-36 w-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#4A4538] text-[#8F8A7F] hover:border-[#C5A15A] hover:text-[#D6B875]">
                  <ImagePlus size={28} />
                  <span className="mt-2 text-sm">Upload Thumbnail</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleThumbnailChange}
                    className="hidden"
                  />
                </label>
              )}

              {thumbnail && (
                <label className="flex h-36 w-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#4A4538] text-[#8F8A7F] hover:border-[#C5A15A] hover:text-[#D6B875]">
                  <ImagePlus size={28} />
                  <span className="mt-2 text-sm">Change Thumbnail</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleThumbnailChange}
                    className="hidden"
                  />
                </label>
              )}

              {existingThumbnail && removeThumbnail && !thumbnail && (
                <label className="flex h-36 w-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#4A4538] text-[#8F8A7F] hover:border-[#C5A15A] hover:text-[#D6B875]">
                  <ImagePlus size={28} />
                  <span className="mt-2 text-sm">Upload Thumbnail</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleThumbnailChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Gallery */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-medium">
                Gallery Images
              </label>

              <span className="text-xs text-[#A6A39A]">
                {existingImages.length + newImages.length}/9 images
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

              {existingImages.map((image, index) => (
                <div key={image.public_id || index} className="relative">
                  <img
                    src={image.url}
                    alt={`Property ${index + 1}`}
                    className="h-32 w-full rounded-xl border border-[#3A3529] object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeExistingImage(index)}
                    className="absolute right-2 top-2 rounded-full bg-red-950/300 p-1.5 text-[#11110F]"
                  >
                    <X size={14} />
                  </button>

                  <p className="mt-1 text-xs text-[#8F8A7F]">Existing image</p>
                </div>
              ))}

              {newImages.map((image, index) => (
                <div key={`${image.name}-${index}`} className="relative">
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`New property ${index + 1}`}
                    className="h-32 w-full rounded-xl border border-[#3A3529] object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeNewImage(index)}
                    className="absolute right-2 top-2 rounded-full bg-red-950/300 p-1.5 text-[#11110F]"
                  >
                    <X size={14} />
                  </button>

                  <p className="mt-1 text-xs text-[#8F8A7F]">New image</p>
                </div>
              ))}

              {existingImages.length + newImages.length < 9 && (
                <label className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#4A4538] text-[#8F8A7F] hover:border-[#C5A15A] hover:text-[#D6B875]">
                  <ImagePlus size={26} />
                  <span className="mt-2 text-xs">Add Images</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleImagesChange}
                    className="hidden"
                  />
                </label>
              )}

            </div>
          </div>
        </section>

        {/* Amenities */}
        <section className="rounded-2xl border border-[#3A3529] bg-[#1C1B17] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Amenities</h2>
              <p className="text-sm text-[#A6A39A]">
                Manage property facilities
              </p>
            </div>

            <button
              type="button"
              onClick={addAmenity}
              className="flex items-center gap-2 rounded-lg bg-[#2A261D] px-3 py-2 text-sm font-medium text-[#C5A15A]"
            >
              <Plus size={16} />
              Add Amenity
            </button>
          </div>

          <div className="space-y-3">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="grid grid-cols-1 gap-3 rounded-xl border border-[#33312A] p-3 sm:grid-cols-[1fr_1fr_auto]"
              >
                <input
                  value={amenity.name}
                  onChange={(e) =>
                    updateAmenity(index, "name", e.target.value)
                  }
                  placeholder="Amenity name"
                  className="rounded-lg border border-[#3A3529] bg-[#151512] px-3 py-2 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
                />

                <input
                  value={amenity.icon}
                  onChange={(e) =>
                    updateAmenity(index, "icon", e.target.value)
                  }
                  placeholder="Icon name / URL"
                  className="rounded-lg border border-[#3A3529] bg-[#151512] px-3 py-2 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
                />

                <button
                  type="button"
                  onClick={() => removeAmenity(index)}
                  className="flex items-center justify-center rounded-lg p-2 text-red-400 hover:bg-red-950/30"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}

            {amenities.length === 0 && (
              <p className="py-5 text-center text-sm text-[#8F8A7F]">
                No amenities added yet.
              </p>
            )}
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-2xl border border-[#3A3529] bg-[#1C1B17] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#2A261D] p-3 text-[#C5A15A]">
                <HelpCircle size={21} />
              </div>
              <div>
                <h2 className="font-semibold">Frequently Asked Questions</h2>
                <p className="text-sm text-[#A6A39A]">
                  Manage property FAQs
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={addFaq}
              className="flex items-center gap-2 rounded-lg bg-[#2A261D] px-3 py-2 text-sm font-medium text-[#C5A15A]"
            >
              <Plus size={16} />
              Add FAQ
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#33312A] p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-[#C4BFB2]">
                    FAQ {index + 1}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeFaq(index)}
                    className="rounded-lg p-2 text-red-400 hover:bg-red-950/30"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <input
                  value={faq.question}
                  onChange={(e) =>
                    updateFaq(index, "question", e.target.value)
                  }
                  placeholder="Enter question"
                  className="mb-3 w-full rounded-lg border border-[#3A3529] bg-[#151512] px-3 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
                />

                <textarea
                  value={faq.answer}
                  onChange={(e) =>
                    updateFaq(index, "answer", e.target.value)
                  }
                  placeholder="Enter answer"
                  rows={3}
                  className="w-full rounded-lg border border-[#3A3529] bg-[#151512] px-3 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
                />
              </div>
            ))}

            {faqs.length === 0 && (
              <p className="py-5 text-center text-sm text-[#8F8A7F]">
                No FAQs added yet.
              </p>
            )}
          </div>
        </section>

        {/* Connectivity */}
        <section className="rounded-2xl border border-[#3A3529] bg-[#1C1B17] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#2A261D] p-3 text-[#C5A15A]">
                <Wifi size={21} />
              </div>
              <div>
                <h2 className="font-semibold">Connectivity</h2>
                <p className="text-sm text-[#A6A39A]">
                  Nearby transport facilities
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={addConnectivity}
              className="flex items-center gap-2 rounded-lg bg-[#2A261D] px-3 py-2 text-sm font-medium text-[#C5A15A]"
            >
              <Plus size={16} />
              Add
            </button>
          </div>

          <div className="space-y-3">
            {connectivity.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 gap-3 rounded-xl border border-[#33312A] p-3 sm:grid-cols-[1fr_1fr_auto]"
              >
                <select
                  value={item.way}
                  onChange={(e) =>
                    updateConnectivity(index, "way", e.target.value)
                  }
                  className="rounded-lg border border-[#3A3529] bg-[#151512] px-3 py-2 text-sm text-[#F5F0E6] outline-none focus:border-[#C5A15A]"
                >
                  <option value="railway">Railway</option>
                  <option value="airport">Airport</option>
                  <option value="metro">Metro</option>
                </select>

                <input
                  value={item.symbol}
                  onChange={(e) =>
                    updateConnectivity(index, "symbol", e.target.value)
                  }
                  placeholder="Symbol / icon"
                  className="rounded-lg border border-[#3A3529] bg-[#151512] px-3 py-2 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267] focus:border-[#C5A15A]"
                />

                <button
                  type="button"
                  onClick={() => removeConnectivity(index)}
                  className="flex items-center justify-center rounded-lg p-2 text-red-400 hover:bg-red-950/30"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}

            {connectivity.length === 0 && (
              <p className="py-5 text-center text-sm text-[#8F8A7F]">
                No connectivity details added yet.
              </p>
            )}
          </div>
        </section>

        {/* Submit */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/admin/properties")}
            className="rounded-xl border border-[#3A3529] bg-[#1C1B17] px-6 py-3 text-sm font-medium text-[#C4BFB2] hover:bg-[#29271F]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-7 py-3 text-sm font-medium text-[#11110F] hover:bg-[#D6B875] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}

            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default EditProperty;
