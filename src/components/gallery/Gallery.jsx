
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Images, Maximize2 } from "lucide-react";
import api from "../../utils/axios";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await api.get("/api/public/getprojects");
      const property = response.data?.data?.[0];

      setImages(property?.propertyImages || []);
    } catch (err) {
      console.error("Gallery fetch error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const closePreview = () => setActiveIndex(null);

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const showPrevious = () => {
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#0B0B0B] px-5 py-20 md:px-10 lg:px-20"
    >
      {/* Background Glow */}
      <div className="absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#C5A15A]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center" data-reveal>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C5A15A]/30 bg-[#C5A15A]/5 px-4 py-2">
            <Images size={15} className="text-[#C5A15A]" />
            <span className="text-xs font-medium uppercase tracking-[3px] text-[#C5A15A]">
              Our Gallery
            </span>
          </div>

          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            A Glimpse of{" "}
            <span className="text-[#C5A15A]">Green Fields</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Explore the beauty and spaces of Green Fields through our
            collection of photographs.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-20 bg-[#C5A15A]" />
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-xl bg-white/5 md:h-72"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="py-16 text-center">
            <p className="mb-4 text-gray-400">
              Unable to load gallery images.
            </p>
            <button
              onClick={fetchGallery}
              className="rounded-lg border border-[#C5A15A] px-6 py-2 text-sm text-[#C5A15A] transition hover:bg-[#C5A15A] hover:text-black"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && images.length === 0 && (
          <div className="py-16 text-center text-gray-400">
            No gallery images available yet.
          </div>
        )}

        {/* Gallery Grid */}
        {!loading && !error && images.length > 0 && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {images.map((image, index) => (
              <button
                key={image._id || index}
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#151515] text-left ${
                  index === 0
                    ? "col-span-2 row-span-2 h-[280px] md:h-[500px]"
                    : "h-[135px] md:h-[240px]"
                }`}
              >
                <img
                  src={image.url}
                  alt={image.name || `Green Field view ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3 md:p-5">
                  <span className="text-xs font-medium capitalize text-white md:text-sm">
                    {image.name?.replace(/[-_]/g, " ") || `View ${index + 1}`}
                  </span>

                  <span className="rounded-full border border-white/30 bg-black/30 p-2 text-white backdrop-blur-sm transition group-hover:border-[#C5A15A] group-hover:bg-[#C5A15A] group-hover:text-black">
                    <Maximize2 size={15} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Bottom Text */}
        {!loading && !error && images.length > 0 && (
          <p className="mt-8 text-center text-xs tracking-wider text-gray-500">
            {images.length} PHOTOGRAPHS · GREEN FIELD
          </p>
        )}
      </div>

      {/* Full Screen Image Preview */}
      {activeIndex !== null && images[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={closePreview}
        >
          {/* Close */}
          <button
            onClick={closePreview}
            className="absolute right-5 top-5 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-[#C5A15A] hover:text-black"
            aria-label="Close preview"
          >
            <X size={22} />
          </button>

          {/* Previous */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#C5A15A] hover:text-black md:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Image */}
          <div
            className="flex max-h-[85vh] max-w-6xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex].url}
              alt={images[activeIndex].name || "Green Field"}
              className="max-h-[75vh] max-w-full rounded-lg object-contain"
            />

            <div className="mt-5 flex items-center gap-3 text-sm text-gray-300">
              <span className="capitalize">
                {images[activeIndex].name || "Green Field"}
              </span>
              <span className="text-[#C5A15A]">|</span>
              <span>
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          </div>

          {/* Next */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#C5A15A] hover:text-black md:right-8"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default Gallery;
