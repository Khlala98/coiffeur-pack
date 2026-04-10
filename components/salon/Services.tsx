"use client";

import { useRef, useEffect, useState } from "react";
import { ChevronDown, Scissors, Paintbrush, Wind, Heart, Sparkles, Baby, Palette } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface ServicesProps {
  services: SalonClient["services"];
  cardRadius: string;
  sectionPadding: string;
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  coupe: Scissors,
  coloration: Paintbrush,
  balayage: Palette,
  brushing: Wind,
  soin: Heart,
  enfant: Baby,
};

function getIcon(name: string): React.ElementType {
  const lower = name.toLowerCase();
  for (const [key, Icon] of Object.entries(SERVICE_ICONS)) {
    if (lower.includes(key)) return Icon;
  }
  return Sparkles;
}

export default function Services({ services, cardRadius, sectionPadding }: ServicesProps) {
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  if (services.length === 0) return null;

  return (
    <section
      ref={ref}
      id="services"
      className={sectionPadding}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: "all 600ms ease-out",
      }}
    >
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 border border-[var(--color-primary-custom)]/20 text-[var(--color-primary-custom)] text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          <Scissors size={12} aria-hidden="true" />
          Nos prestations
        </span>
        <h2 className="font-playfair text-3xl text-[var(--color-primary-custom)]">
          Des services pour <em className="text-[#8B6914]">chaque envie</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto px-4">
        {services.map((s, i) => {
          const Icon = getIcon(s.nom);
          const isOpen = openIndex === i;
          return (
            <div
              key={s.nom}
              className={`bg-white shadow-sm border border-gray-100 p-5 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${cardRadius}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <Icon size={20} className="text-[var(--color-accent-custom)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-[var(--color-primary-custom)]">{s.nom}</h3>
                    <p className="text-[var(--color-accent-custom)] font-bold text-sm mt-0.5">{s.prix}</p>
                  </div>
                </div>
                {s.description && (
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="text-gray-400 hover:text-[var(--color-primary-custom)] transition-colors p-1 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
                    type="button"
                    aria-label={isOpen ? "Masquer les détails" : "Voir les détails"}
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
              {s.description && isOpen && (
                <p className="text-gray-500 text-sm mt-3 pl-8 animate-[slideUp_200ms_ease-out]">
                  {s.description}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-gray-400 mt-8 max-w-md mx-auto border border-[var(--color-accent-custom)]/20 rounded-lg px-4 py-2">
        Les tarifs sont indicatifs et peuvent varier selon la longueur et l&apos;épaisseur des cheveux.
      </p>
    </section>
  );
}
