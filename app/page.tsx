import { Scissors, ArrowRight, Globe, Palette, Search } from "lucide-react";
import { getAllSalons } from "@/lib/reader";

export default async function HomePage() {
  const salons = await getAllSalons();

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 text-center bg-gradient-to-br from-gray-900 to-gray-700 text-white">
        <div className="max-w-3xl">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Scissors size={36} className="text-white/80" aria-hidden="true" />
            <span className="font-playfair text-2xl font-bold tracking-wide">
              Studio KT
            </span>
          </div>
          <h1 className="font-playfair text-4xl font-bold md:text-6xl leading-tight">
            Des sites vitrines performants pour les salons de coiffure
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 font-body max-w-2xl mx-auto">
            Design sur-mesure, SEO local, résultats garantis. Votre salon mérite
            une présence en ligne à la hauteur de votre savoir-faire.
          </p>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 mt-10 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:scale-[1.03] transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-white"
          >
            Voir nos réalisations
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 md:py-24 px-4">
        <h2 className="font-playfair text-3xl font-bold text-center text-gray-900 mb-16">
          Ce que nous proposons
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mx-auto mb-5">
              <Palette size={24} className="text-gray-700" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              Design sur-mesure
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Un site qui reflète l&apos;ambiance unique de votre salon. Couleurs,
              typographies et mise en page adaptées à votre identité.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mx-auto mb-5">
              <Search size={24} className="text-gray-700" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              SEO local intégré
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Optimisation pour Google Maps, Schema.org, blog SEO et mots-clés
              locaux. Vos futurs clients vous trouvent en premier.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mx-auto mb-5">
              <Globe size={24} className="text-gray-700" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              Hébergement Vercel
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Performance maximale, chargement instantané, HTTPS inclus. Votre
              site est rapide, sécurisé et toujours en ligne.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-12 md:py-24 px-4 bg-white">
        <h2 className="font-playfair text-3xl font-bold text-center text-gray-900 mb-16">
          Nos réalisations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {salons.map((client) => (
            <a
              key={client.slug}
              href={`/${client.slug}`}
              className="group block rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow focus:outline-2 focus:outline-offset-2 focus:outline-gray-800"
            >
              <div
                className="h-48 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${client.couleurs.primary}, ${client.couleurs.accent})`,
                }}
              >
                <Scissors
                  size={40}
                  className="text-white/50 group-hover:scale-110 transition-transform duration-300"
                  aria-hidden="true"
                />
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-xl font-bold text-gray-900">
                  {client.nom}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{client.ville}</p>
                <p className="text-gray-600 text-sm mt-3 line-clamp-2">
                  {client.slogan}
                </p>
                <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-gray-800 group-hover:text-gray-600 transition-colors">
                  Voir le site
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2">
            <Scissors size={20} className="text-gray-400" aria-hidden="true" />
            <span className="font-playfair font-bold">Studio KT</span>
          </div>
          <p className="text-gray-400 text-sm">
            &copy; Studio KT {new Date().getFullYear()}. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
