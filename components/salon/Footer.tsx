"use client";

import { useState } from "react";
import { X, Mail, Phone, MapPin } from "lucide-react";
import type { SalonClient } from "@/data/clients";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

interface FooterProps {
  nom: SalonClient["nom"];
  description: SalonClient["description"];
  instagram: SalonClient["instagram"];
  telephone: SalonClient["telephone"];
  email: SalonClient["email"];
  adresse: SalonClient["adresse"];
  horaires: SalonClient["horaires"];
  slug: string;
}

export default function Footer({ nom, description, instagram, telephone, email, adresse, horaires, slug }: FooterProps) {
  const [showMentions, setShowMentions] = useState(false);

  const telFormatted = telephone.replace(/(\+33)(\d)(\d{2})(\d{2})(\d{2})(\d{2})/, "0$2 $3 $4 $5 $6");
  const openDays = Object.entries(horaires).filter(([, v]) => v.toLowerCase() !== "fermé");
  const horairesSummary = openDays.length > 0
    ? `${openDays[0][0].slice(0, 3)}-${openDays[openDays.length - 1][0].slice(0, 3)} : ${openDays[0][1]}`
    : "";

  return (
    <>
      <footer className="bg-[var(--color-primary-custom)] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1: Logo + description */}
          <div>
            <span className="font-playfair text-xl font-bold">{nom}</span>
            <p className="text-white/60 text-sm mt-3 leading-relaxed line-clamp-3">{description}</p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={`https://instagram.com/${instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[var(--color-accent-custom)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
                aria-label={`Suivre ${nom} sur Instagram`}
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Col 2: Horaires résumés */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Horaires</h4>
            <div className="space-y-1.5 text-sm text-white/60">
              {Object.entries(horaires).map(([jour, heures]) => (
                <div key={jour} className="flex justify-between">
                  <span>{jour}</span>
                  <span>{heures}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Contact</h4>
            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{adresse}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" aria-hidden="true" />
                <a href={`tel:${telephone}`} className="hover:text-white transition-colors">{telFormatted}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0" aria-hidden="true" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
              </div>
            </div>
            <div className="mt-4">
              <a href={`/${slug}/blog`} className="text-sm text-[var(--color-accent-custom)] hover:underline transition-colors">
                Blog →
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {nom} {new Date().getFullYear()}. Tous droits réservés.
          </p>
          <button
            onClick={() => setShowMentions(true)}
            className="text-xs text-white/40 underline hover:text-white/60 transition-colors"
            type="button"
          >
            Mentions légales
          </button>
        </div>
      </footer>

      {showMentions && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70"
          onClick={(e) => { if (e.target === e.currentTarget) setShowMentions(false); }}
          role="dialog"
          aria-modal="true"
          aria-label="Mentions légales"
        >
          <div className="bg-white rounded-xl max-w-lg w-full mx-4 p-8 max-h-[80vh] overflow-y-auto relative">
            <button onClick={() => setShowMentions(false)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors" type="button" aria-label="Fermer les mentions légales" autoFocus>
              <X size={22} aria-hidden="true" />
            </button>
            <h3 className="font-playfair text-2xl font-bold mb-6 text-[var(--color-primary-custom)]">Mentions légales</h3>
            <div className="text-sm text-gray-700 space-y-4 font-body">
              <p><strong>Éditeur :</strong> {nom}</p>
              <p>Ce site est un site vitrine présentant les services du salon de coiffure {nom}. Les informations sont fournies à titre indicatif.</p>
              <p><strong>Hébergement :</strong> Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.</p>
              <p><strong>Protection des données :</strong> Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données personnelles. Aucune donnée personnelle n&apos;est collectée sans votre consentement explicite.</p>
              <p><strong>Cookies :</strong> Ce site n&apos;utilise pas de cookies de suivi.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
