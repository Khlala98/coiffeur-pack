"use client";

import { useState } from "react";
import { MessageCircle, X, Clock, MapPin, Phone, Scissors } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface ChatbotFAQProps {
  horaires: SalonClient["horaires"];
  adresse: SalonClient["adresse"];
  telephone: SalonClient["telephone"];
  services: SalonClient["services"];
}

type QuestionKey = "horaires" | "adresse" | "rdv" | "tarifs";

const QUESTIONS: { key: QuestionKey; label: string; icon: React.ReactNode }[] = [
  { key: "horaires", label: "Quels sont vos horaires ?", icon: <Clock size={16} aria-hidden="true" /> },
  { key: "adresse", label: "Où êtes-vous situé ?", icon: <MapPin size={16} aria-hidden="true" /> },
  { key: "rdv", label: "Comment prendre RDV ?", icon: <Phone size={16} aria-hidden="true" /> },
  { key: "tarifs", label: "Quels sont vos tarifs ?", icon: <Scissors size={16} aria-hidden="true" /> },
];

export default function ChatbotFAQ({
  horaires,
  adresse,
  telephone,
  services,
}: ChatbotFAQProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<QuestionKey | null>(null);

  const renderAnswer = (key: QuestionKey) => {
    switch (key) {
      case "horaires":
        return (
          <div className="space-y-1">
            {Object.entries(horaires).map(([jour, heures]) => (
              <div key={jour} className="flex justify-between text-sm">
                <span className="font-medium">{jour}</span>
                <span>{heures}</span>
              </div>
            ))}
          </div>
        );
      case "adresse":
        return (
          <div>
            <p className="text-sm mb-2">{adresse}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresse)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--color-accent-custom)] underline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            >
              Voir sur Google Maps
            </a>
          </div>
        );
      case "rdv":
        return (
          <div>
            <p className="text-sm mb-2">Appelez-nous pour prendre rendez-vous :</p>
            <a
              href={`tel:${telephone}`}
              className="text-sm font-semibold text-[var(--color-accent-custom)] underline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            >
              {telephone}
            </a>
          </div>
        );
      case "tarifs":
        return (
          <div className="space-y-1">
            {services.map((s) => (
              <div key={s.nom} className="flex justify-between text-sm">
                <span>{s.nom}</span>
                <span className="font-semibold text-[var(--color-accent-custom)]">
                  {s.prix}
                </span>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 w-[350px] max-h-[500px] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 animate-[slideUp_300ms_ease-out]"
          role="dialog"
          aria-label="Chatbot FAQ"
        >
          <div className="bg-[var(--color-primary-custom)] text-white px-4 py-3 flex items-center justify-between">
            <span className="font-semibold text-sm">Une question ?</span>
            <button
              onClick={() => {
                setOpen(false);
                setSelected(null);
              }}
              type="button"
              className="hover:bg-white/10 rounded-full p-1 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
              aria-label="Fermer le chatbot"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {selected ? (
              <div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-xs text-[var(--color-accent-custom)] mb-3 underline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
                  type="button"
                >
                  ← Retour aux questions
                </button>
                <div className="bg-gray-50 rounded-lg p-3">
                  {renderAnswer(selected)}
                </div>
              </div>
            ) : (
              QUESTIONS.map((q) => (
                <button
                  key={q.key}
                  onClick={() => setSelected(q.key)}
                  className="w-full text-left flex items-center gap-2 px-4 py-3 rounded-lg bg-gray-50 hover:bg-[var(--color-accent-custom)]/10 hover:translate-x-1 transition-all duration-200 text-sm focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
                  type="button"
                >
                  {q.icon}
                  {q.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-custom)] text-white shadow-lg hover:scale-[1.05] transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
        type="button"
        aria-label={open ? "Fermer le chatbot" : "Ouvrir le chatbot FAQ"}
      >
        {open ? (
          <X size={28} aria-hidden="true" />
        ) : (
          <MessageCircle size={28} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
