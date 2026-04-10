"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { Star, MessageCircle } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface ReviewsProps {
  avis: SalonClient["avis"];
  cardRadius: string;
  sectionPadding: string;
}

export default function Reviews({ avis, cardRadius, sectionPadding }: ReviewsProps) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (avis.length <= 1 || paused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % avis.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [avis.length, paused]);

  const goTo = useCallback((i: number) => setCurrent(i), []);

  if (avis.length === 0) return null;

  const avg = avis.reduce((s, a) => s + a.note, 0) / avis.length;
  const a = avis[current];

  return (
    <section
      ref={ref}
      id="avis"
      className={sectionPadding}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: "all 600ms ease-out",
      }}
    >
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 border border-[var(--color-primary-custom)]/20 text-[var(--color-primary-custom)] text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          <MessageCircle size={12} aria-hidden="true" />
          Avis clients
        </span>
        <h2 className="font-playfair text-3xl text-[var(--color-primary-custom)]">
          Ce que nos clients <em className="text-[#8B6914]">disent de nous</em>
        </h2>

        <div className="mt-4 inline-flex items-center gap-2 text-sm text-gray-500">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.round(avg) ? "fill-[var(--color-accent-custom)] text-[var(--color-accent-custom)]" : "text-gray-300"}
                aria-hidden="true"
              />
            ))}
          </div>
          {avg.toFixed(1)}/5 — {avis.length} avis
        </div>
      </div>

      <div
        className="max-w-2xl mx-auto px-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={`relative bg-white shadow-lg p-8 md:p-10 text-center overflow-hidden ${cardRadius}`}>
          {/* Guillemet décoratif */}
          <svg
            className="absolute top-4 left-4 w-20 h-20"
            viewBox="0 0 64 64"
            fill="var(--color-accent-custom)"
            opacity={0.08}
            aria-hidden="true"
          >
            <path d="M14 32c-5.5 0-10-4.5-10-10s4.5-10 10-10c1.1 0 2 .2 2.9.5C13.3 8.2 8 4 8 4s12-2 16 8c2.5 6.2 1 14-4 18-1.8 1.3-3.8 2-6 2zm30 0c-5.5 0-10-4.5-10-10s4.5-10 10-10c1.1 0 2 .2 2.9.5C43.3 8.2 38 4 38 4s12-2 16 8c2.5 6.2 1 14-4 18-1.8 1.3-3.8 2-6 2z" />
          </svg>

          <p className="relative z-10 text-gray-700 text-lg italic leading-relaxed">
            &ldquo;{a.texte}&rdquo;
          </p>
          <div className="relative z-10 mt-6">
            <span className="font-semibold text-[var(--color-primary-custom)]">{a.prenom}</span>
            <span className="text-gray-400 mx-2">·</span>
            <div className="inline-flex gap-0.5" aria-label={`Note : ${a.note} sur 5`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < a.note ? "fill-[var(--color-accent-custom)] text-[var(--color-accent-custom)]" : "text-gray-300"}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-gray-400 mx-2">·</span>
            <time className="text-gray-400 text-sm" dateTime={a.date}>
              {new Date(a.date).toLocaleDateString("fr-FR", { year: "numeric", month: "long" })}
            </time>
          </div>
        </div>

        {avis.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {avis.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)] ${
                  i === current
                    ? "bg-[var(--color-accent-custom)] scale-110"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                type="button"
                aria-label={`Voir l'avis ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
