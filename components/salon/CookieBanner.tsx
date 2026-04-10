"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
    window.dispatchEvent(new Event("cookie-consent-update"));
  };

  const refuse = () => {
    localStorage.setItem("cookie-consent", "refused");
    setVisible(false);
    window.dispatchEvent(new Event("cookie-consent-update"));
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 shadow-lg px-4 py-4 sm:px-6 animate-[slideUp_300ms_ease-out]"
      role="dialog"
      aria-label="Consentement cookies"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">
          Ce site utilise des cookies pour mesurer l&apos;audience et améliorer
          votre expérience. Aucun cookie publicitaire n&apos;est utilisé.
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={refuse}
            className="px-5 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-gray-400"
            type="button"
          >
            Refuser
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 text-sm bg-[var(--color-accent-custom,#E17055)] text-white rounded-lg hover:scale-[1.02] transition-all duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            type="button"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
