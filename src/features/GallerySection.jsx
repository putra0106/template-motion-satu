import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import Ornament from "../components/ui/Ornament";
import useScrollReveal from "../hooks/useScrollReveal";
import { galeriFoto } from "../lib/placeholder";

export default function GallerySection() {
  const [ref, isVisible] = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(null);

  function closeLightbox() {
    setActiveIndex(null);
  }

  function showPrev(e) {
    e.stopPropagation();
    setActiveIndex(
      (current) => (current - 1 + galeriFoto.length) % galeriFoto.length,
    );
  }

  function showNext(e) {
    e.stopPropagation();
    setActiveIndex((current) => (current + 1) % galeriFoto.length);
  }

  return (
    <div
      ref={ref}
      className={`reveal-up ${isVisible ? "is-visible" : ""} flex flex-col items-center gap-6 px-6 py-16`}>
      <Ornament />
      <h2
        className="text-3xl"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        Our Moment
      </h2>
      <p
        className="text-sm italic text-center max-w-xs"
        style={{ color: "var(--color-dark)" }}>
        "Mencintai bukan untuk menyamai, tetapi keikhlasan menerima perbedaan."
      </p>

      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        {galeriFoto.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`gallery-item overflow-hidden rounded-xl ${
              index % 5 === 0 ? "col-span-2 h-56" : "h-32"
            }`}>
            <img
              src={src}
              alt={`Momen ke-${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="lightbox-overlay fixed inset-0 z-[100] bg-black/90 flex items-center justify-center px-4"
          onClick={closeLightbox}>
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Tutup"
            className="absolute top-6 right-6 text-white/90 hover:text-white">
            <X size={28} />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Foto sebelumnya"
            className="absolute left-3 text-white/90 hover:text-white">
            <ChevronLeft size={32} />
          </button>

          <img
            src={galeriFoto[activeIndex]}
            alt={`Momen ke-${activeIndex + 1}`}
            className="lightbox-image max-h-[80vh] max-w-full rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            onClick={showNext}
            aria-label="Foto berikutnya"
            className="absolute right-3 text-white/90 hover:text-white">
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </div>
  );
}
