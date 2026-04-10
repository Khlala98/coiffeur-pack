import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { SalonClient } from "@/data/clients";
import { getSalon, getAllSlugs } from "@/lib/reader";
import { getAmbianceStyles } from "@/lib/ambiance";
import Navbar from "@/components/salon/Navbar";
import Hero from "@/components/salon/Hero";
import Highlights from "@/components/salon/Highlights";
import Services from "@/components/salon/Services";
import About from "@/components/salon/About";
import Gallery from "@/components/salon/Gallery";
import Reviews from "@/components/salon/Reviews";
import Schedule from "@/components/salon/Schedule";
import Contact from "@/components/salon/Contact";
import Footer from "@/components/salon/Footer";
import ChatbotFAQ from "@/components/salon/ChatbotFAQ";
import DynamicFavicon from "@/components/salon/DynamicFavicon";
import CookieBanner from "@/components/salon/CookieBanner";
import Analytics from "@/components/salon/Analytics";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs
    .filter((s) => /^[a-z0-9-]+$/.test(s))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = await getSalon(slug);
  if (!client) return {};

  const title = `${client.nom} — ${client.slogan} | Salon de coiffure à ${client.ville}`;
  const description = client.description;
  const url = `https://studiokt.fr/${client.slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "fr_FR",
      siteName: client.nom,
      ...(client.photos?.[0] && {
        images: [{ url: client.photos[0], alt: `Photo du salon ${client.nom}` }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(client.photos?.[0] && { images: [client.photos[0]] }),
    },
    alternates: { canonical: url },
  };
}

function buildJsonLd(client: SalonClient) {
  const dayMap: Record<string, string> = {
    Lundi: "Mo",
    Mardi: "Tu",
    Mercredi: "We",
    Jeudi: "Th",
    Vendredi: "Fr",
    Samedi: "Sa",
    Dimanche: "Su",
  };

  const openingHours = Object.entries(client.horaires)
    .filter(([, v]) => v.toLowerCase() !== "fermé")
    .map(([jour, heures]) => {
      const day = dayMap[jour] ?? jour;
      const formatted = heures.replace("h", ":").replace("-", "-").replace("h", ":");
      return `${day} ${formatted}`;
    });

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HairSalon"],
    name: client.nom,
    description: client.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: client.adresse,
    },
    telephone: client.telephone,
    email: client.email,
    url: `https://studiokt.fr/${client.slug}`,
    image: client.photos?.[0] ?? null,
    openingHours,
  };

  if (client.avis.length > 0) {
    const avg =
      client.avis.reduce((sum, a) => sum + a.note, 0) / client.avis.length;
    jsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      reviewCount: client.avis.length,
    };
  }

  return jsonLd;
}

export default async function SalonPage({ params }: PageProps) {
  const { slug } = await params;
  const client = await getSalon(slug);
  if (!client) notFound();

  const ambiance = getAmbianceStyles(client.ambiance);
  const jsonLd = buildJsonLd(client);
  const avgNote = client.avis.length > 0
    ? client.avis.reduce((s, a) => s + a.note, 0) / client.avis.length
    : 0;

  return (
    <>
      <DynamicFavicon accentColor={client.couleurs.accent} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        style={{
          ["--color-primary-custom" as string]: client.couleurs.primary,
          ["--color-accent-custom" as string]: client.couleurs.accent,
          ["--color-bg-custom" as string]: client.couleurs.background,
          background: client.couleurs.background,
          ...(ambiance.backgroundTexture ?? {}),
        }}
      >
        <Navbar nom={client.nom} telephone={client.telephone} slug={client.slug} />

        <Hero
          nom={client.nom}
          slogan={client.slogan}
          description={client.description}
          telephone={client.telephone}
          ville={client.ville}
          avisCount={client.avis.length}
          averageNote={avgNote}
          slug={client.slug}
          photo={client.photos?.[0] ?? null}
        />

        <Highlights
          avisCount={client.avis.length}
          averageNote={avgNote}
          sectionPadding={ambiance.sectionPadding}
        />

        <div className="section-divider" />

        <Services
          services={client.services}
          cardRadius={ambiance.cardRadius}
          sectionPadding={ambiance.sectionPadding}
        />

        <div className="section-divider" />

        <About
          description={client.description}
          photo={client.photos?.[1] ?? null}
          cardRadius={ambiance.cardRadius}
          sectionPadding={ambiance.sectionPadding}
        />

        <div className="section-divider" />

        <Gallery
          photos={client.photos}
          cardRadius={ambiance.cardRadius}
          sectionPadding={ambiance.sectionPadding}
        />

        <div className="section-divider" />

        <Reviews
          avis={client.avis}
          cardRadius={ambiance.cardRadius}
          sectionPadding={ambiance.sectionPadding}
        />

        <div className="section-divider" />

        <Schedule
          horaires={client.horaires}
          adresse={client.adresse}
          telephone={client.telephone}
          cardRadius={ambiance.cardRadius}
          sectionPadding={ambiance.sectionPadding}
        />

        <div className="section-divider" />

        <Contact
          formspreeId={client.formspreeId}
          telephone={client.telephone}
          adresse={client.adresse}
          cardRadius={ambiance.cardRadius}
          sectionPadding={ambiance.sectionPadding}
        />

        <Footer
          nom={client.nom}
          description={client.description}
          instagram={client.instagram}
          telephone={client.telephone}
          email={client.email}
          adresse={client.adresse}
          horaires={client.horaires}
          slug={client.slug}
        />

        <ChatbotFAQ
          horaires={client.horaires}
          adresse={client.adresse}
          telephone={client.telephone}
          services={client.services}
        />

        <CookieBanner />
        {client.gaId && <Analytics gaId={client.gaId} />}
      </div>
    </>
  );
}
