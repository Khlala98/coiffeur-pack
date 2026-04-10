"use client";

import { useEffect, useCallback, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  photos: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const goPrev = useCallback(() => {
    onNavigate(currentIndex > 0 ? currentIndex - 1 : photos.length - 1);
  }, [currentIndex, photos.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate(currentIndex < photos.length - 1 ? currentIndex + 1 : 0);
  }, [currentIndex, photos.length, onNavigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", handleKey);
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Galerie photo en plein écran"
    >
      <button
        ref={closeBtnRef}
        onClick={onClose}
        className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
        type="button"
        aria-label="Fermer la galerie"
      >
        <X size={28} aria-hidden="true" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            onClick={goPrev}
            className="absolute left-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
            type="button"
            aria-label="Photo précédente"
          >
            <ChevronLeft size={32} aria-hidden="true" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
            type="button"
            aria-label="Photo suivante"
          >
            <ChevronRight size={32} aria-hidden="true" />
          </button>
        </>
      )}

      <img
        src={photos[currentIndex]}
        alt={`Photo du salon – vue ${currentIndex + 1} sur ${photos.length}`}
        className="max-h-[85vh] max-w-[90vw] object-contain"
      />
    </div>
  );
}
