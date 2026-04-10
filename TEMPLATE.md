# TEMPLATE — Prompt de régénération complète du projet

Copiez le bloc ci-dessous et collez-le dans Claude Code pour régénérer le projet de A à Z. Remplacez uniquement la section "INFOS DU COIFFEUR" en bas avec les données de votre client.

---

````
Tu es un développeur frontend senior spécialisé Next.js, TypeScript strict, Tailwind CSS. Tu produis du code production-ready. Chaque fichier compile sans erreur au premier `next build`.

## STACK TECHNIQUE

- Next.js 16+ (App Router), TypeScript strict, Tailwind CSS v4
- Dépendances : `lucide-react`, `@keystatic/core`, `@keystatic/next`, `@tailwindcss/typography`
- Fonts : Playfair Display (titres) + DM Sans (corps) via `next/font/google`
- Hébergement : Vercel

## ARCHITECTURE COMPLÈTE

```
/app
  layout.tsx              → Root layout (lang="fr", fonts, hreflang)
  page.tsx                → Redirect permanent vers /[slug]
  globals.css             → Tailwind v4 + CSS custom properties + animations
  not-found.tsx           → 404 personnalisé (icône Scissors, lien retour)
  sitemap.ts              → Sitemap dynamique depuis content/
  robots.ts               → Robots.txt (allow all, sitemap ref)
  /[slug]
    page.tsx              → Site one-page du salon (Server Component)
  /[slug]/blog
    page.tsx              → Blog listing
  /[slug]/blog/[id]
    page.tsx              → Article individuel
  /keystatic
    layout.tsx            → Wrapper simple <div>{children}</div>
    /[[...params]]
      page.tsx            → "use client" + <Keystatic config={config} />
  /api/keystatic
    /[...params]
      route.ts            → makeRouteHandler Keystatic
/components/salon
  Navbar.tsx              → Sticky, transparent→solid au scroll, burger mobile
  Hero.tsx                → Photo parallax + overlay dégradé + badge + infos
  Highlights.tsx          → 4 atouts horizontaux (icônes accent)
  Services.tsx            → Grid cards + icônes par service + accordion expand
  About.tsx               → Photo 60% + texte 40%, inversé mobile
  Gallery.tsx             → Masonry CSS (1/2/3 cols) + lightbox au clic
  Lightbox.tsx            → Overlay noir 90% + nav clavier (flèches, Escape)
  Reviews.tsx             → Carousel 1 avis à la fois + dots + auto-play 5s
  Schedule.tsx            → 2 colonnes (horaires + Google Maps iframe)
  Contact.tsx             → 2 CTA + formulaire Formspree + états succès/erreur
  Footer.tsx              → 3 colonnes fond primary + modale mentions légales
  ChatbotFAQ.tsx          → Bouton flottant z-50 + panneau 4 questions
  DynamicFavicon.tsx      → Favicon SVG dynamique (couleur accent)
  CookieBanner.tsx        → Bandeau RGPD (accepter/refuser, localStorage)
  Analytics.tsx           → Google Analytics conditionnel au consentement
  PhoneButton.tsx         → Bouton téléphone flottant (optionnel)
/lib
  fonts.ts                → Playfair Display + DM Sans
  ambiance.ts             → getAmbianceStyles() → cardRadius, titleWeight, etc.
  reader.ts               → Lecture directe filesystem content/salons/
/data
  clients.ts              → Interface SalonClient + palettes recommandées
/content/salons/[slug]
  index.json              → Données complètes du salon (géré par Keystatic)
keystatic.config.tsx      → Schéma CMS (collection salons, tous les champs)
vercel.json               → { "framework": "nextjs" }
```

## INTERFACE DONNÉES

```ts
export interface SalonClient {
  slug: string;
  nom: string;
  slogan: string;
  ville: string;
  adresse: string;
  telephone: string;
  email: string;
  instagram: string;
  horaires: Record<string, string>;
  services: { nom: string; prix: string; description?: string }[];
  description: string;
  ambiance: "moderne" | "bohème" | "luxe" | "urbain" | "naturel" | "minimaliste";
  couleurs: { primary: string; accent: string; background: string };
  photos: string[] | null;
  avis: { prenom: string; texte: string; note: number; date: string }[];
  blog: { id: string; titre: string; metaTitle: string; metaDescription: string; contenu: string; motCle: string; date: string }[];
  formspreeId?: string;
  gaId?: string;
}
```

## AMBIANCE → STYLES

Le champ `ambiance` modifie les styles via `getAmbianceStyles()` dans `/lib/ambiance.ts` :

| Ambiance | cardRadius | titleWeight | titleExtra | sectionPadding | Texture |
|----------|-----------|-------------|-----------|---------------|---------|
| moderne | rounded-none | font-bold | — | py-12 md:py-24 | Aucune |
| bohème | rounded-2xl | font-normal | — | py-12 md:py-24 | SVG cercles opacity 0.03 |
| luxe | rounded-sm | font-light | uppercase tracking-[0.1em] | py-16 md:py-32 | Aucune |
| urbain | rounded-lg | font-extrabold | — | py-12 md:py-24 | Aucune |
| naturel | rounded-xl | font-normal | — | py-12 md:py-24 | Dégradé vert opacity 0.02 |
| minimaliste | rounded-none | font-light | — | py-12 md:py-24 | Aucune |

## PALETTES RECOMMANDÉES

| Ambiance | primary | accent | background |
|----------|---------|--------|------------|
| moderne | #1A1A2E | #E94560 | #F5F5F5 |
| bohème | #5B4636 | #C8956C | #FFF8F0 |
| luxe | #0D0D0D | #C9A96E | #FAFAF8 |
| urbain | #212529 | #20C997 | #F8F9FA |
| naturel | #1B4332 | #D4A373 | #FEFAE0 |
| minimaliste | #2B2B2B | #6C63FF | #FFFFFF |

## globals.css

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme inline {
  --color-primary: var(--color-primary-custom, #2D3436);
  --color-accent: var(--color-accent-custom, #E17055);
  --color-bg: var(--color-bg-custom, #FAFAFA);
  --font-playfair: var(--font-playfair-var), serif;
  --font-body: var(--font-body-var), sans-serif;
}

:root {
  --color-primary-custom: #2D3436;
  --color-accent-custom: #E17055;
  --color-bg-custom: #FAFAFA;
}

body {
  background: var(--color-bg-custom);
  color: var(--color-primary-custom);
  font-family: var(--font-body);
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.section-divider {
  height: 1px;
  background: var(--color-primary-custom);
  opacity: 0.08;
  max-width: 72rem;
  margin: 0 auto;
}

@media (max-width: 767px) {
  .parallax-hero { background-attachment: scroll !important; }
}
```

## DESIGN — SPÉCIFICATIONS DÉTAILLÉES

### Navbar (Navbar.tsx)
- Fixed top-0 z-50, h-[72px]
- Fond transparent sur le Hero → `bg-[var(--color-bg-custom)] shadow-md` au scroll (seuil: 60px)
- Texte blanc sur Hero → couleur primary au scroll
- Logo : nom salon (font-playfair bold) à gauche
- Liens au centre : Services, Avis, Horaires, Blog (lien `<a>`), Contact — smooth scroll offset -72px
- Bouton "Prendre RDV" (bg accent, rounded-full) à droite, hidden sur mobile
- Burger menu (Menu/X icons) sur mobile, panneau bg-bg-custom avec slideUp animation

### Hero (Hero.tsx)
- Plein écran min-h-screen, photo en `background: url() center/cover no-repeat`
- Parallax : `background-attachment: fixed` sur desktop uniquement
- Overlay dégradé fort : `linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.8) 100%)`
- Badge pill au-dessus du titre : "✂ Salon de coiffure à {ville}" — bordure et texte #F5DEB3, rounded-full, uppercase tracking-widest
- Titre : font-playfair 4xl md:6xl lg:7xl bold, blanc
- Slogan : font-playfair italic, couleur #F5DEB3 (blé doré clair)
- Description : text-sm md:text-base, gray-300, max-w-xl mx-auto
- 2 CTA : "Prendre rendez-vous" (bg accent, rounded-full) + "Découvrir" (border white/60, rounded-full)
- Ligne d'infos sous les CTA : Clock "Ouvert du mardi au samedi" · Star "{note}★ — {n} avis" · MapPin "{ville}" — text-xs gray-400
- Animation : fade-in + translateY(20px→0), 600ms ease-out, délai 100ms

### Highlights (Highlights.tsx — entre Hero et Services)
- Grid 2 cols mobile, 4 cols desktop, gap-4
- 4 cards : bg-white, rounded-xl, shadow-sm, p-5, text-center
- Icônes accent (Home, Ear, Sparkles, Star) + titre bold + description courte
- Contenu : "Salon intimiste", "Écoute attentive", "Techniques modernes", "{note}★ — {n} avis"
- IntersectionObserver fade-in

### Badges de section (sur chaque section)
- Pill avec bordure primary/20, texte primary, text-[10px], uppercase, tracking-widest, rounded-full, px-4 py-1.5
- Icône lucide-react 12px + texte
- Services : Scissors + "Nos prestations"
- À propos : Heart + "Notre histoire"
- Galerie : Camera + "Nos réalisations"
- Avis : MessageCircle + "Avis clients"
- Horaires : Clock + "Horaires"
- Contact : Phone + "Contact"

### Titres de section
- font-playfair text-3xl, couleur primary
- Un mot en `<em className="text-[#8B6914]">` (doré foncé, bien visible sur fond clair)
- "Des services pour *chaque envie*"
- "Un salon qui vous *ressemble*"
- "Découvrez notre *savoir-faire*"
- "Ce que nos clients *disent de nous*"
- "Quand venir nous *voir*"
- "Prêt(e) pour un nouveau *look* ?"

### Services (Services.tsx)
- Grid 1 col mobile, 2 md, 3 lg, gap-4
- Cards : bg-white, border gray-100, shadow-sm, hover:shadow-md hover:-translate-y-0.5, transition 300ms
- Icône par service (mapping automatique par mot-clé) :
  - "coupe" → Scissors, "coloration" → Paintbrush, "balayage" → Palette
  - "brushing" → Wind, "soin" → Heart, "enfant" → Baby, default → Sparkles
- Layout card : icône accent + nom bold + prix accent bold + chevron (si description)
- Chevron expand/collapse (ChevronDown, rotate-180 quand ouvert)
- Description : text-gray-500 text-sm, animate slideUp 200ms
- Note en bas : "Les tarifs sont indicatifs..." dans encadré border accent/20 rounded-lg

### À propos (About.tsx)
- Layout : flex-col-reverse md:flex-row, gap-10
- Image (60%) : h-80 object-cover shadow-lg + cardRadius, ou fallback dégradé primary→accent
- Texte (40%) : text-lg leading-relaxed gray-600 font-body

### Galerie (Gallery.tsx)
- Masonry CSS : columns 1 mobile, 2 md, 3 lg, column-gap 1rem
- Photos : break-inside-avoid, mb-4, shadow-lg, lazy loading
- Fallback photo 404 : div dégradé + Scissors icon white/60
- Fallback photos null : 6 divs dégradé placeholder
- Click → Lightbox (overlay noir 90%, nav clavier flèches+Escape, z-[100])

### Avis (Reviews.tsx)
- Carousel : 1 avis visible à la fois, max-w-2xl mx-auto
- Note Google au-dessus : étoiles + "{avg}/5 — {n} avis"
- Card : bg-white shadow-lg p-8 md:p-10 text-center, cardRadius
- Guillemet SVG décoratif (opacity 0.08, couleur accent) en position absolute
- Citation en italique, texte gray-700
- Prénom bold primary · étoiles individuelles · date formatée
- Dots navigation cliquables : active = bg accent + scale-110, inactive = bg gray-300
- Auto-play : rotation toutes les 5s, pause au mouseenter, reprise au mouseleave

### Horaires (Schedule.tsx)
- 2 colonnes lg (1 col mobile)
- Colonne 1 : table horaires (bg-white shadow-sm border gray-100, cardRadius)
  - Jour actuel surligné en accent + bold
  - 3 boutons CTA sous la table : Itinéraire (bg primary), Appeler (bg accent), WhatsApp (#25D366) — tous rounded-full
- Colonne 2 : iframe Google Maps (`https://maps.google.com/maps?q={adresse}&output=embed`) h-72 lg:h-full

### Contact (Contact.tsx)
- Titre : "Prêt(e) pour un nouveau *look* ?" + sous-texte gray-500
- 2 CTA côte à côte : "Appeler — {tel formaté}" (bg accent) + "WhatsApp" (border primary, hover:bg-primary)
- Formulaire Formspree (nom, email, message) si formspreeId présent
  - États : idle → sending (disabled) → success (CheckCircle vert) → error (AlertCircle rouge)
  - Submit via fetch + Accept: application/json
  - TODO commenté si formspreeId absent
- Adresse centrée en bas (MapPin icon inline)
- Bouton WhatsApp flottant fixed bottom-6 right-6 z-40

### Footer (Footer.tsx)
- bg-[var(--color-primary-custom)], text-white, py-12
- 3 colonnes (1 col mobile, 3 cols md) :
  - Col 1 : nom (font-playfair bold) + description (line-clamp-3 white/60) + Instagram (SVG inline)
  - Col 2 : titre "HORAIRES" (uppercase tracking-wider white/80) + table jour/heures (white/60)
  - Col 3 : titre "CONTACT" + adresse (MapPin) + tel (Phone) + email (Mail) + lien Blog
- Footer bottom : copyright © {année} + bouton "Mentions légales"
- Modale mentions légales (fixed z-[110]) : éditeur, hébergement Vercel, RGPD, cookies

### ChatbotFAQ (ChatbotFAQ.tsx)
- Bouton flottant fixed bottom-6 right-6 z-50, bg accent, 56px, MessageCircle icon
- Panneau 350px wide, max-h-500px, bg-white rounded-xl shadow-2xl, animate slideUp 300ms
- Header bg primary + bouton fermer
- 4 questions prédéfinies (boutons cliquables, hover:translate-x-1) :
  - Horaires → table formatée
  - Adresse → texte + lien Google Maps
  - RDV → téléphone cliquable
  - Tarifs → table service/prix
- Bouton retour "← Retour aux questions"

### CookieBanner (CookieBanner.tsx)
- fixed bottom-0 left-0 right-0 z-30, bg-white border-t shadow-lg
- Texte + 2 boutons : "Refuser" (border gray-300) + "Accepter" (bg accent)
- localStorage("cookie-consent") : "accepted" | "refused"
- Dispatch Event("cookie-consent-update") pour notifier Analytics

### Analytics (Analytics.tsx)
- Charge Google Analytics (gtag.js) seulement si cookie-consent === "accepted"
- Écoute cookie-consent-update en temps réel
- Script strategy afterInteractive

### DynamicFavicon (DynamicFavicon.tsx)
- Génère SVG : cercle couleur accent + icône ciseaux blancs
- Injecte comme favicon via Blob URL

## READER (lib/reader.ts)

Lecture directe du filesystem (pas de reader Keystatic runtime — plus fiable) :
- `CONTENT_DIR = path.join(process.cwd(), "content", "salons")`
- `readRawSalon(slug)` : lit `content/salons/{slug}/index.json`
- `toSalonClient(slug, raw)` : convertit JSON → SalonClient
- `getAllSalons()`, `getSalon(slug)`, `getAllSlugs()`

## KEYSTATIC CONFIG

Collection `salons` avec tous les champs de SalonClient :
- slugField: "nom", path: "content/salons/*", format: { data: "json" }
- Champs : nom (slug), slogan, ville, adresse, telephone, email, instagram, description (multiline), ambiance (select 6 options), couleurPrimary/Accent/Background, formspreeId, gaId, photos (array image), horaires (array {jour select, heures}), services (array {nom, prix, description}), avis (array {prenom, texte, note integer 1-5, date}), blog (array {id, titre, metaTitle, metaDescription, contenu multiline, motCle, date})

Page admin : `/keystatic` — "use client" + `<Keystatic config={config as unknown as Config} />`
API route : `/api/keystatic/[...params]` — makeRouteHandler

## SEO

- `generateMetadata()` dans chaque page dynamique (title, description, OG, Twitter Cards, canonical)
- Schema.org JSON-LD `["LocalBusiness", "HairSalon"]` avec openingHours dynamique et aggregateRating conditionnel
- Sitemap dynamique depuis content/ (salon + blog pages)
- Robots.txt allow all
- hreflang="fr" dans le layout
- Images : alt descriptifs sur toutes les photos
- Blog : 5 articles SEO local, 400-600 mots, mot-clé "{service} + {ville}", H1 avec mot-clé, 2-3 H2, meta title < 60 chars, meta description < 155 chars

## LIENS

Tous les liens internes utilisent des `<a href="...">` natifs (pas de `<Link>` de next/link) pour garantir la navigation HTML standard.

## Z-INDEX

- z-[110] : Modale mentions légales
- z-[100] : Lightbox galerie
- z-50 : Navbar + ChatbotFAQ
- z-40 : WhatsApp flottant
- z-30 : CookieBanner

## PHOTOS PAR DÉFAUT (Unsplash)

```json
[
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800"
]
```

## CAS LIMITES

| Condition | Comportement |
|-----------|-------------|
| photos null | 6 divs dégradé primary→accent + icône Scissors |
| Photo URL 404 | onError → div dégradé fallback |
| services.length === 0 | Section Services masquée (return null) |
| avis.length === 0 | Section Avis masquée (return null) |
| horaires vides | Section Horaires masquée (return null) |
| formspreeId absent | TODO commenté + message placeholder |
| Slug inexistant | Page 404 via notFound() |
| gaId absent | Composant Analytics non rendu |

## BLOG — 5 ARTICLES SEO LOCAL

Rédige 5 articles complets (400-600 mots chacun) avec ces mots-clés :
1. "coupe tendance {ville}" — Coupes à la mode, conseils
2. "balayage naturel {ville}" — Technique, entretien, avantages
3. "soin kératine {ville}" — Fonctionnement, résultats, prix
4. "coiffeur centre-ville {ville}" — Pourquoi choisir ce salon
5. "entretenir couleur cheveux {ville}" — Conseils domicile

Chaque article : H1 avec mot-clé, 2-3 H2, contenu HTML, meta title < 60 chars, meta description < 155 chars, ton informatif et naturel.

## EXÉCUTION

1. `npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm --no-turbopack`
2. `npm install lucide-react @keystatic/core @keystatic/next @tailwindcss/typography`
3. Crée tous les fichiers dans l'ordre : config (globals.css, fonts, ambiance, reader, clients.ts, keystatic.config) → composants → pages → contenu JSON → blog articles
4. `app/page.tsx` = redirect vers `/{slug}`
5. Vérifie `npx tsc --noEmit` puis `npx next build` — 0 erreur
6. Le site doit être fonctionnel sur `npm run dev`

---

## INFOS DU COIFFEUR

Remplacez les valeurs ci-dessous :

```
Nom du salon : L'Atelier de Camille
Slug : atelier-camille
Slogan : L'élégance au naturel
Ville : Rennes
Adresse : 14 rue de la Monnaie, 35000 Rennes
Téléphone : +33756841239
Email : contact@atelier-camille.fr
Instagram : atelier.camille.rennes
Ambiance : naturel
Couleurs : primary #1B4332, accent #D4A373, background #FEFAE0

Horaires :
- Lundi : Fermé
- Mardi : 9h-19h
- Mercredi : 9h-19h
- Jeudi : 9h-20h
- Vendredi : 9h-19h
- Samedi : 9h-18h
- Dimanche : Fermé

Services :
- Coupe femme — 40€ — Coupe personnalisée, shampoing et coiffage
- Coupe homme — 25€ — Coupe tendance, shampoing inclus
- Coloration complète — 65€ — Coloration sur-mesure avec soin Olaplex
- Balayage — 85€ — Technique main levée pour un résultat naturel
- Brushing — 25€
- Soin profond — 30€ — Soin restructurant kératine 30min
- Coupe enfant (–12 ans) — 18€

Description : Niché au cœur de Rennes, L'Atelier de Camille est un salon intimiste où chaque visite devient un moment de détente. Camille et son équipe allient techniques modernes et écoute attentive pour révéler votre style unique.

Photos (URLs Unsplash ou laisser null pour placeholders) :
- https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800
- https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800
- https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800
- https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800
- https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800
- https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800

Avis :
- Sophie — Camille a parfaitement compris ce que je voulais, résultat magnifique ! — 5/5 — 2025-02-14
- Thomas — Première coupe homme ici, je ne change plus de salon. — 5/5 — 2025-01-28
- Léa — Le balayage est sublime, très naturel. Ambiance hyper relaxante. — 5/5 — 2025-01-05
- Marc — Bon accueil, coupe soignée. Je recommande. — 4/5 — 2024-12-12
- Amina — Le soin kératine a sauvé mes cheveux, merci Camille ! — 5/5 — 2024-11-20

Formspree ID : xvoeqkdl (ou laisser vide)
Google Analytics ID : (laisser vide si pas configuré)
```

Crée le projet complet, vérifie que tout compile, et confirme que `npm run dev` fonctionne.
````
