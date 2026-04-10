"use client";

import { useRef, useEffect, useState } from "react";
import { MapPin, Phone, MessageCircle as WhatsAppIcon, Clock } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface ScheduleProps {
  horaires: SalonClient["horaires"];
  adresse: SalonClient["adresse"];
  telephone: SalonClient["telephone"];
  cardRadius: string;
  sectionPadding: string;
}

const JOUR_INDEX: Record<string, number> = {
  Dimanche: 0, Lundi: 1, Mardi: 2, Mercredi: 3, Jeudi: 4, Vendredi: 5, Samedi: 6,
};

export default function Schedule({ horaires, adresse, telephone, cardRadius, sectionPadding }: ScheduleProps) {
  const [visible, setVisible] = useState(false);
  const [todayIndex, setTodayIndex] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => { setTodayIndex(new Date().getDay()); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  if (Object.keys(horaires).length === 0) return null;

  const whatsappNumber = telephone.replace(/[^0-9]/g, "");
  const mapsQuery = encodeURIComponent(adresse);

  return (
    <section
      ref={ref}
      id="horaires"
      className={sectionPadding}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: "all 600ms ease-out",
      }}
    >
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 border border-[var(--color-primary-custom)]/20 text-[var(--color-primary-custom)] text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          <Clock size={12} aria-hidden="true" />
          Horaires
        </span>
        <h2 className="font-playfair text-3xl text-[var(--color-primary-custom)]">
          Quand venir nous <em className="text-[#8B6914]">voir</em>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className={`bg-white shadow-sm border border-gray-100 p-6 ${cardRadius}`}>
            <table className="w-full text-left">
              <tbody>
                {Object.entries(horaires).map(([jour, heures]) => {
                  const isToday = JOUR_INDEX[jour] === todayIndex;
                  return (
                    <tr key={jour} className={isToday ? "text-[var(--color-accent-custom)] font-semibold" : "text-gray-600"}>
                      <td className="py-2.5 px-3">{jour}</td>
                      <td className="py-2.5 px-3 text-right">{heures}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--color-primary-custom)] text-white px-5 py-3 rounded-full text-sm hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
              aria-label="Voir l'itinéraire sur Google Maps"
            >
              <MapPin size={16} aria-hidden="true" />
              Itinéraire
            </a>
            <a
              href={`tel:${telephone}`}
              className="inline-flex items-center gap-2 bg-[var(--color-accent-custom)] text-white px-5 py-3 rounded-full text-sm hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
              aria-label={`Appeler le salon au ${telephone}`}
            >
              <Phone size={16} aria-hidden="true" />
              Appeler
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full text-sm hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[#25D366]"
              aria-label="Contacter via WhatsApp"
            >
              <WhatsAppIcon size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className={`overflow-hidden shadow-sm border border-gray-100 ${cardRadius}`}>
          <iframe
            title={`Carte Google Maps — ${adresse}`}
            src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`}
            className="w-full h-72 lg:h-full border-0"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
