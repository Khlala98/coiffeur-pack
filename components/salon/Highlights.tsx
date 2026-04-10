"use client";

import { useRef, useEffect, useState } from "react";
import { Home, Ear, Sparkles, Star } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface HighlightsProps {
  avisCount: number;
  averageNote: number;
  sectionPadding: string;
}

const ITEMS = [
  { icon: Home, title: "Salon intimiste", desc: "Un espace chaleureux à taille humaine" },
  { icon: Ear, title: "Écoute attentive", desc: "Chaque rendez-vous commence par un échange" },
  { icon: Sparkles, title: "Techniques modernes", desc: "Formations continues, produits premium" },
];

export default function Highlights({ avisCount, averageNote, sectionPadding }: HighlightsProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={sectionPadding}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: "all 600ms ease-out",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="bg-white rounded-xl shadow-sm p-5 text-center">
            <item.icon size={24} className="mx-auto mb-3 text-[var(--color-accent-custom)]" aria-hidden="true" />
            <h3 className="font-semibold text-sm text-[var(--color-primary-custom)]">{item.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
          </div>
        ))}
        <div className="bg-white rounded-xl shadow-sm p-5 text-center">
          <Star size={24} className="mx-auto mb-3 fill-[var(--color-accent-custom)] text-[var(--color-accent-custom)]" aria-hidden="true" />
          <h3 className="font-semibold text-sm text-[var(--color-primary-custom)]">
            {averageNote.toFixed(1)}★ — {avisCount} avis
          </h3>
          <p className="text-xs text-gray-500 mt-1">Nos clients nous recommandent</p>
        </div>
      </div>
    </section>
  );
}
