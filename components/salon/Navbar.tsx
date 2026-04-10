"use client";

import { useState, useEffect, useCallback } from "react";
import { Phone, Menu, X } from "lucide-react";

interface NavbarProps {
  nom: string;
  telephone: string;
  slug: string;
}

export default function Navbar({ nom, telephone, slug }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-bg-custom)] shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-[72px]">
        <a href={`/${slug}`} className="font-playfair text-lg font-bold" style={{ color: scrolled ? "var(--color-primary-custom)" : "#fff" }}>
          {nom}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["Services", "Avis", "Horaires"].map((label) => (
            <button
              key={label}
              onClick={() => scrollTo(label.toLowerCase())}
              className="text-sm transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
              style={{ color: scrolled ? "var(--color-primary-custom)" : "rgba(255,255,255,0.85)" }}
              type="button"
            >
              {label}
            </button>
          ))}
          <a
            href={`/${slug}/blog`}
            className="text-sm transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            style={{ color: scrolled ? "var(--color-primary-custom)" : "rgba(255,255,255,0.85)" }}
          >
            Blog
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="text-sm transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            style={{ color: scrolled ? "var(--color-primary-custom)" : "rgba(255,255,255,0.85)" }}
            type="button"
          >
            Contact
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${telephone}`}
            className="hidden sm:inline-flex items-center gap-2 bg-[var(--color-accent-custom)] text-white text-sm px-5 py-2.5 rounded-full hover:brightness-110 transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
          >
            <Phone size={14} aria-hidden="true" />
            Prendre RDV
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            style={{ color: scrolled ? "var(--color-primary-custom)" : "#fff" }}
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[var(--color-bg-custom)] border-t border-[var(--color-primary-custom)]/10 px-4 pb-4 shadow-lg animate-[slideUp_200ms_ease-out]">
          {["Services", "Avis", "Horaires"].map((label) => (
            <button
              key={label}
              onClick={() => scrollTo(label.toLowerCase())}
              className="block w-full text-left py-3 text-[var(--color-primary-custom)] hover:text-[var(--color-accent-custom)] transition-colors text-sm"
              type="button"
            >
              {label}
            </button>
          ))}
          <a
            href={`/${slug}/blog`}
            className="block w-full text-left py-3 text-[var(--color-primary-custom)] hover:text-[var(--color-accent-custom)] transition-colors text-sm"
          >
            Blog
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="block w-full text-left py-3 text-[var(--color-primary-custom)] hover:text-[var(--color-accent-custom)] transition-colors text-sm"
            type="button"
          >
            Contact
          </button>
          <a
            href={`tel:${telephone}`}
            className="mt-2 inline-flex items-center gap-2 bg-[var(--color-accent-custom)] text-white text-sm px-5 py-2.5 rounded-full"
          >
            <Phone size={14} aria-hidden="true" />
            Prendre RDV
          </a>
        </div>
      )}
    </nav>
  );
}
