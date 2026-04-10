"use client";

import { useRef, useEffect, useState } from "react";
import { Scissors, Camera } from "lucide-react";
import Lightbox from "./Lightbox";

interface GalleryProps {
  photos: string[] | null;
  cardRadius: string;
  sectionPadding: string;
}

export default function Gallery({ photos, cardRadius, sectionPadding }: GalleryProps) {
  const [visible, setVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [errorIndices, setErrorIndices] = useState<Set<number>>(new Set());
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleImageError = (index: number) => {
    setErrorIndices((prev) => new Set(prev).add(index));
  };

  const placeholders = Array.from({ length: 6 }, (_, i) => i);

  return (
    <>
      <section
        ref={ref}
        id="galerie"
        className={sectionPadding}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(20px)",
          transition: "all 600ms ease-out",
        }}
      >
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 border border-[var(--color-primary-custom)]/20 text-[var(--color-primary-custom)] text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Camera size={12} aria-hidden="true" />
            Nos réalisations
          </span>
          <h2 className="font-playfair text-3xl text-[var(--color-primary-custom)]">
            Découvrez notre <em className="text-[#8B6914]">savoir-faire</em>
          </h2>
        </div>
        <div className="max-w-6xl mx-auto px-4">
          <style>{`
            @media (min-width: 768px) { .gallery-masonry { columns: 2 !important; } }
            @media (min-width: 1024px) { .gallery-masonry { columns: 3 !important; } }
          `}</style>
          <div className="gallery-masonry" style={{ columns: "1", columnGap: "1rem" }}>
            {photos
              ? photos.map((src, i) =>
                  errorIndices.has(i) ? (
                    <div
                      key={i}
                      className={`mb-4 break-inside-avoid h-64 flex items-center justify-center shadow-lg ${cardRadius}`}
                      style={{ background: "linear-gradient(135deg, var(--color-primary-custom), var(--color-accent-custom))" }}
                      role="img"
                      aria-label="Photo du salon indisponible"
                    >
                      <Scissors size={40} className="text-white/60" aria-hidden="true" />
                    </div>
                  ) : (
                    <button
                      key={i}
                      onClick={() => setLightboxIndex(i)}
                      className={`mb-4 break-inside-avoid block w-full overflow-hidden shadow-lg cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)] ${cardRadius}`}
                      type="button"
                      aria-label={`Agrandir la photo ${i + 1} du salon`}
                    >
                      <img
                        src={src}
                        alt={`Photo du salon – vue ${i + 1}`}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                        onError={() => handleImageError(i)}
                      />
                    </button>
                  )
                )
              : placeholders.map((i) => (
                  <div
                    key={i}
                    className={`mb-4 break-inside-avoid h-64 flex items-center justify-center shadow-lg ${cardRadius}`}
                    style={{ background: "linear-gradient(135deg, var(--color-primary-custom), var(--color-accent-custom))" }}
                    role="img"
                    aria-label={`Illustration décorative ${i + 1}`}
                  >
                    <Scissors size={40} className="text-white/60" aria-hidden="true" />
                  </div>
                ))}
          </div>
        </div>
      </section>

      {photos && lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
