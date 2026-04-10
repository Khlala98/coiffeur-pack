"use client";

import { Phone } from "lucide-react";

interface PhoneButtonProps {
  telephone: string;
}

export default function PhoneButton({ telephone }: PhoneButtonProps) {
  return (
    <a
      href={`tel:${telephone}`}
      className="fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-custom)] text-white shadow-lg hover:scale-[1.05] transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
      aria-label={`Appeler le salon au ${telephone}`}
    >
      <Phone size={24} aria-hidden="true" />
    </a>
  );
}
