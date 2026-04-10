import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSalon, getAllSalons } from "@/lib/reader";
import { CalendarDays, ArrowLeft, Phone } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string; id: string }>;
}

export async function generateStaticParams() {
  const salons = await getAllSalons();
  const result: { slug: string; id: string }[] = [];
  for (const client of salons) {
    if (!/^[a-z0-9-]+$/.test(client.slug)) continue;
    for (const article of client.blog) {
      result.push({ slug: client.slug, id: article.id });
    }
  }
  return result;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, id } = await params;
  const client = await getSalon(slug);
  if (!client) return {};

  const article = client.blog.find((b) => b.id === id);
  if (!article) return {};

  const url = `https://studiokt.fr/${slug}/blog/${id}`;

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url,
      type: "article",
      locale: "fr_FR",
      siteName: client.nom,
    },
    twitter: {
      card: "summary",
      title: article.metaTitle,
      description: article.metaDescription,
    },
    alternates: { canonical: url },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug, id } = await params;
  const client = await getSalon(slug);
  if (!client) notFound();

  const article = client.blog.find((b) => b.id === id);
  if (!article) notFound();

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
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <a
            href={`/${client.slug}/blog`}
            className="inline-flex items-center gap-1 text-sm text-[var(--color-accent-custom)] hover:underline transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Blog
          </a>
          <a
            href={`/${client.slug}`}
            className="text-sm text-gray-400 hover:text-[var(--color-primary-custom)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
          >
            {client.nom}
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12 md:py-24">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <CalendarDays size={16} aria-hidden="true" />
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>

        <article
          className="prose prose-lg max-w-none font-body
            prose-headings:font-playfair prose-headings:text-[var(--color-primary-custom)]
            prose-a:text-[var(--color-accent-custom)]
            prose-strong:text-[var(--color-primary-custom)]"
          dangerouslySetInnerHTML={{ __html: article.contenu }}
        />

        <div className="mt-16 pt-8 border-t border-gray-200 text-center space-y-4">
          <p className="text-lg font-semibold text-[var(--color-primary-custom)]">
            Envie d&apos;un RDV ?
          </p>
          <a
            href={`tel:${client.telephone}`}
            className="inline-flex items-center gap-2 bg-[var(--color-accent-custom)] text-white px-8 py-4 rounded-xl hover:scale-[1.03] transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            aria-label={`Appeler le salon au ${client.telephone}`}
          >
            <Phone size={18} aria-hidden="true" />
            Appelez-nous au {client.telephone}
          </a>
          <div>
            <a
              href={`/${client.slug}`}
              className="inline-flex items-center gap-2 text-sm text-[var(--color-accent-custom)] hover:underline transition-colors mt-2 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-custom)]"
            >
              Découvrir {client.nom}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
