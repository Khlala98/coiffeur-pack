"use client";

import { useEffect, useState } from "react";
import { Phone, ChevronDown, Star, MapPin, Clock } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface HeroProps {
  nom: SalonClient["nom"];
  slogan: SalonClient["slogan"];
  description: SalonClient["description"];
  telephone: SalonClient["telephone"];
  ville: SalonClient["ville"];
  avisCount: number;
  averageNote: number;
  slug: string;
  photo: string | null;
}

export default function Hero({
  nom,
  slogan,
  description,
  telephone,
  ville,
  avisCount,
  averageNote,
  slug,
  photo,
}: HeroProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center text-white"
      style={{
        background: photo
          ? `url(${photo}) center/cover no-repeat`
          : "linear-gradient(135deg, var(--color-primary-custom), var(--color-accent-custom))",
        backgroundAttachment: photo ? "fixed" : undefined,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.8) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="relative z-10 max-w-3xl"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(20px)",
          transition: "all 600ms ease-out",
        }}
      >
        {/* Badge */}
        <span className="inline-flex items-center gap-2 border border-[#F5DEB3] text-[#F5DEB3] text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          ✂ Salon de coiffure à {ville}
        </span>

        <h1 className="font-playfair text-4xl font-bold md:text-6xl lg:text-7xl">
          {nom}
        </h1>
        <p className="mt-3 text-xl md:text-2xl font-playfair italic text-[#F5DEB3]">
          {slogan}
        </p>
        <p className="mt-4 text-sm md:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={`tel:${telephone}`}
            className="inline-flex items-center gap-2 bg-[var(--color-accent-custom)] px-8 py-4 text-white rounded-full hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-white font-medium"
            aria-label={`Appeler le salon au ${telephone}`}
          >
            <Phone size={18} aria-hidden="true" />
            Prendre rendez-vous
          </a>
          <button
            onClick={() => scrollToSection("services")}
            className="inline-flex items-center gap-2 border-2 border-white/60 px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-white font-medium"
            type="button"
          >
            <ChevronDown size={18} aria-hidden="true" />
            Découvrir
          </button>
        </div>

        {/* Ligne infos */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400">
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden="true" />
            Ouvert du mardi au samedi
          </span>
          <span className="text-gray-600" aria-hidden="true">·</span>
          {avisCount > 0 && (
            <>
              <span className="inline-flex items-center gap-1">
                <Star size={13} className="fill-[var(--color-accent-custom)] text-[var(--color-accent-custom)]" aria-hidden="true" />
                {averageNote.toFixed(1)}★ — {avisCount} avis
              </span>
              <span className="text-gray-600" aria-hidden="true">·</span>
            </>
          )}
          <span className="inline-flex items-center gap-1">
            <MapPin size={13} aria-hidden="true" />
            {ville}
          </span>
        </div>
      </div>
    </section>
  );
}
