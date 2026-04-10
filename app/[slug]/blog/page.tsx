import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSalon, getAllSlugs } from "@/lib/reader";
import { CalendarDays } from "lucide-react";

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

  const title = `Blog — ${client.nom} | Coiffeur à ${client.ville}`;
  const description = `Conseils coiffure, tendances et actualités du salon ${client.nom} à ${client.ville}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://studiokt.fr/${client.slug}/blog`,
      type: "website",
      locale: "fr_FR",
    },
    alternates: { canonical: `https://studiokt.fr/${client.slug}/blog` },
  };
}

export default async function BlogListingPage({ params }: PageProps) {
  const { slug } = await params;
  const client = await getSalon(slug);
  if (!client) notFound();

  const articles = [...client.blog].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div
      className="min-h-screen"
      style={{
        ["--color-primary-custom" as string]: client.couleurs.primary,
        ["--color-accent-custom" as string]: client.couleurs.accent,
        ["--color-bg-custom" as string]: client.couleurs.background,
        background: client.couleurs.background,
      }}
    >
      <header className="py-6 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <a
            href={`/${client.slug}`}
            className="font-playfair text-lg text-[var(--color-primary-custom)] hover:text-[var(--color-accent-custom)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
          >
            ← {client.nom}
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 md:py-24">
        <h1 className="font-playfair text-4xl font-bold text-[var(--color-primary-custom)] mb-12 text-center">
          Blog
        </h1>

        {articles.length === 0 ? (
          <p className="text-center text-gray-500">Aucun article pour le moment.</p>
        ) : (
          <div className="space-y-8">
            {articles.map((article) => (
              <a
                key={article.id}
                href={`/${client.slug}/blog/${article.id}`}
                className="block bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
              >
                <h2 className="font-playfair text-2xl font-semibold text-[var(--color-primary-custom)] mb-3">
                  {article.titre}
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <CalendarDays size={16} aria-hidden="true" />
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <p className="mt-3 text-gray-600 text-sm">{article.metaDescription}</p>
              </a>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
