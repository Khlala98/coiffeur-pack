"use client";

import { useEffect } from "react";

interface DynamicFaviconProps {
  accentColor: string;
}

export default function DynamicFavicon({ accentColor }: DynamicFaviconProps) {
  useEffect(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" fill="${accentColor}"/>
      <g transform="translate(8,6)" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round">
        <path d="M3 0C3 0 1 4 1 8C1 12 3 14 3 14"/>
        <path d="M13 0C13 0 15 4 15 8C15 12 13 14 13 14"/>
        <path d="M3 14L8 20L13 14"/>
        <circle cx="8" cy="8" r="2" fill="white"/>
      </g>
    </svg>`;

    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/svg+xml";
    link.href = url;

    return () => URL.revokeObjectURL(url);
  }, [accentColor]);

  return null;
}
