"use client";

import { useRef, useEffect, useState, type FormEvent } from "react";
import { Send, MessageCircle, CheckCircle, AlertCircle, Phone as PhoneIcon } from "lucide-react";
import type { SalonClient } from "@/data/clients";

interface ContactProps {
  formspreeId: SalonClient["formspreeId"];
  telephone: SalonClient["telephone"];
  adresse: SalonClient["adresse"];
  cardRadius: string;
  sectionPadding: string;
}

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact({ formspreeId, telephone, adresse, cardRadius, sectionPadding }: ContactProps) {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const ref = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const whatsappNumber = telephone.replace(/[^0-9]/g, "");
  const telFormatted = telephone.replace(/(\+33)(\d)(\d{2})(\d{2})(\d{2})(\d{2})/, "0$2 $3 $4 $5 $6");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formspreeId) return;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setStatus("success"); formRef.current?.reset(); }
      else setStatus("error");
    } catch { setStatus("error"); }
  };

  return (
    <>
      <section
        ref={ref}
        id="contact"
        className={sectionPadding}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(20px)",
          transition: "all 600ms ease-out",
        }}
      >
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 border border-[var(--color-primary-custom)]/20 text-[var(--color-primary-custom)] text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <PhoneIcon size={12} aria-hidden="true" />
            Contact
          </span>
          <h2 className="font-playfair text-3xl text-[var(--color-primary-custom)]">
            Prêt(e) pour un nouveau <em className="text-[#8B6914]">look</em> ?
          </h2>
          <p className="text-gray-500 mt-3">Réservez en ligne ou appelez-nous directement.</p>
        </div>

        <div className="max-w-2xl mx-auto px-4">
          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href={`tel:${telephone}`}
              className="inline-flex items-center justify-center gap-2 bg-[var(--color-accent-custom)] text-white px-8 py-4 rounded-full font-medium hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            >
              <PhoneIcon size={18} aria-hidden="true" />
              Appeler — {telFormatted}
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-[var(--color-primary-custom)] text-[var(--color-primary-custom)] px-8 py-4 rounded-full font-medium hover:bg-[var(--color-primary-custom)] hover:text-white transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-primary-custom)]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
          </div>

          {/* Form */}
          {formspreeId ? (
            <>
              {status === "success" ? (
                <div className={`bg-white shadow-sm border border-gray-100 p-8 text-center ${cardRadius}`} role="status">
                  <CheckCircle size={48} className="mx-auto mb-4 text-green-500" aria-hidden="true" />
                  <p className="text-lg font-semibold text-[var(--color-primary-custom)]">Message envoyé avec succès !</p>
                  <p className="text-gray-500 mt-2 text-sm">Nous vous répondrons dans les plus brefs délais.</p>
                  <button onClick={() => setStatus("idle")} className="mt-6 text-sm text-[var(--color-accent-custom)] underline" type="button">
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className={`bg-white shadow-sm border border-gray-100 p-8 ${cardRadius}`}>
                  {status === "error" && (
                    <div className="mb-6 flex items-center gap-3 bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm" role="alert">
                      <AlertCircle size={20} className="flex-shrink-0" aria-hidden="true" />
                      Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone.
                    </div>
                  )}
                  <div className="mb-5">
                    <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5 text-[var(--color-primary-custom)]">Nom</label>
                    <input id="contact-name" type="text" name="name" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-2 focus:outline-[var(--color-accent-custom)] focus:border-transparent" />
                  </div>
                  <div className="mb-5">
                    <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5 text-[var(--color-primary-custom)]">Email</label>
                    <input id="contact-email" type="email" name="email" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-2 focus:outline-[var(--color-accent-custom)] focus:border-transparent" />
                  </div>
                  <div className="mb-5">
                    <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5 text-[var(--color-primary-custom)]">Message</label>
                    <textarea id="contact-message" name="message" rows={4} required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-2 focus:outline-[var(--color-accent-custom)] focus:border-transparent resize-y" />
                  </div>
                  <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 bg-[var(--color-accent-custom)] text-white px-8 py-3.5 rounded-full hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)] w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed font-medium">
                    <Send size={16} aria-hidden="true" />
                    {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
                  </button>
                </form>
              )}
            </>
          ) : (
            /* TODO: Ajouter formspreeId dans clients.ts */
            <p className="text-center text-gray-500">Le formulaire de contact sera bientôt disponible.</p>
          )}

          <p className="text-center text-sm text-gray-400 mt-6">
            <MapPinInline /> {adresse}
          </p>
        </div>
      </section>

      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-[1.05] transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[#25D366]"
        aria-label="Contacter via WhatsApp"
      >
        <MessageCircle size={28} aria-hidden="true" />
      </a>
    </>
  );
}

function MapPinInline() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1 -mt-0.5" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
