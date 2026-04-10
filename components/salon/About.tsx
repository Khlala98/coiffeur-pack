"use client";

import { useRef, useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface AboutProps {
  description: string;
  photo: string | null;
  cardRadius: string;
  sectionPadding: string;
}

export default function About({ description, photo, cardRadius, sectionPadding }: AboutProps) {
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
      id="a-propos"
      className={sectionPadding}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: "all 600ms ease-out",
      }}
    >
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 border border-[var(--color-primary-custom)]/20 text-[var(--color-primary-custom)] text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          <Heart size={12} aria-hidden="true" />
          Notre histoire
        </span>
        <h2 className="font-playfair text-3xl text-[var(--color-primary-custom)]">
          Un salon qui vous <em className="text-[#8B6914]">ressemble</em>
        </h2>
      </div>
      <div className="max-w-6xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-10">
        <div className="w-full md:w-[60%]">
          {photo ? (
            <img
              src={photo}
              alt="Intérieur du salon de coiffure"
              className={`w-full h-80 object-cover shadow-lg ${cardRadius}`}
              loading="lazy"
            />
          ) : (
            <div
              className={`w-full h-80 shadow-lg ${cardRadius}`}
              style={{ background: "linear-gradient(135deg, var(--color-primary-custom), var(--color-accent-custom))" }}
              role="img"
              aria-label="Illustration du salon de coiffure"
            />
          )}
        </div>
        <div className="w-full md:w-[40%]">
          <p className="text-lg leading-relaxed text-gray-600 font-body">{description}</p>
        </div>
      </div>
    </section>
  );
}
