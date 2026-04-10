/**
 * Palettes recommandées par ambiance :
 * moderne    → primary: #1A1A2E, accent: #E94560, background: #F5F5F5
 * bohème     → primary: #5B4636, accent: #C8956C, background: #FFF8F0
 * luxe       → primary: #0D0D0D, accent: #C9A96E, background: #FAFAF8
 * urbain     → primary: #212529, accent: #20C997, background: #F8F9FA
 * naturel    → primary: #1B4332, accent: #D4A373, background: #FEFAE0
 * minimaliste→ primary: #2B2B2B, accent: #6C63FF, background: #FFFFFF
 */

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
  blog: {
    id: string;
    titre: string;
    metaTitle: string;
    metaDescription: string;
    contenu: string;
    motCle: string;
    date: string;
  }[];
  formspreeId?: string;
  gaId?: string;
}

export const clients: SalonClient[] = [
  {
    slug: "atelier-camille",
    nom: "L'Atelier de Camille",
    slogan: "L'élégance au naturel",
    ville: "Rennes",
    adresse: "14 rue de la Monnaie, 35000 Rennes",
    telephone: "+33756841239",
    email: "contact@atelier-camille.fr",
    instagram: "atelier.camille.rennes",
    horaires: {
      Lundi: "Fermé",
      Mardi: "9h-19h",
      Mercredi: "9h-19h",
      Jeudi: "9h-20h",
      Vendredi: "9h-19h",
      Samedi: "9h-18h",
      Dimanche: "Fermé",
    },
    services: [
      {
        nom: "Coupe femme",
        prix: "40€",
        description: "Coupe personnalisée, shampoing et coiffage",
      },
      {
        nom: "Coupe homme",
        prix: "25€",
        description: "Coupe tendance, shampoing inclus",
      },
      {
        nom: "Coloration complète",
        prix: "65€",
        description: "Coloration sur-mesure avec soin Olaplex",
      },
      {
        nom: "Balayage",
        prix: "85€",
        description: "Technique main levée pour un résultat naturel",
      },
      { nom: "Brushing", prix: "25€" },
      {
        nom: "Soin profond",
        prix: "30€",
        description: "Soin restructurant kératine 30min",
      },
      { nom: "Coupe enfant (–12 ans)", prix: "18€" },
    ],
    description:
      "Niché au cœur de Rennes, L'Atelier de Camille est un salon intimiste où chaque visite devient un moment de détente. Camille et son équipe allient techniques modernes et écoute attentive pour révéler votre style unique.",
    ambiance: "naturel",
    // WARNING: contraste potentiellement insuffisant entre primary (#1B4332) et background (#FEFAE0)
    couleurs: { primary: "#1B4332", accent: "#D4A373", background: "#FEFAE0" },
    photos: null,
    avis: [
      {
        prenom: "Sophie",
        texte: "Camille a parfaitement compris ce que je voulais, résultat magnifique !",
        note: 5,
        date: "2025-02-14",
      },
      {
        prenom: "Thomas",
        texte: "Première coupe homme ici, je ne change plus de salon.",
        note: 5,
        date: "2025-01-28",
      },
      {
        prenom: "Léa",
        texte: "Le balayage est sublime, très naturel. Ambiance hyper relaxante.",
        note: 5,
        date: "2025-01-05",
      },
      {
        prenom: "Marc",
        texte: "Bon accueil, coupe soignée. Je recommande.",
        note: 4,
        date: "2024-12-12",
      },
      {
        prenom: "Amina",
        texte: "Le soin kératine a sauvé mes cheveux, merci Camille !",
        note: 5,
        date: "2024-11-20",
      },
    ],
    blog: [
      {
        id: "coupe-tendance-rennes-2025",
        titre: "Les coupes tendance à Rennes en 2025",
        metaTitle: "Coupes tendance Rennes 2025 | L'Atelier de Camille",
        metaDescription: "Découvrez les coupes femme et homme les plus demandées à Rennes en 2025. Conseils et inspirations par L'Atelier de Camille.",
        motCle: "coupe tendance Rennes",
        date: "2025-03-15",
        contenu: `<h1>Les coupes tendance à Rennes en 2025</h1>

<p>Chaque saison apporte son lot de nouveautés capillaires, et 2025 ne fait pas exception. À Rennes, les clientes et clients de L'Atelier de Camille recherchent des coupes qui allient style contemporain et praticité au quotidien. Tour d'horizon des tendances les plus demandées dans notre salon de la rue de la Monnaie.</p>

<h2>Le carré texturé : la star de la saison</h2>

<p>Le carré revient en force, mais dans une version plus déstructurée. Contrairement au carré classique très lisse, la version 2025 joue sur les textures : des pointes effilées, un léger mouvement naturel et un volume maîtrisé. Cette coupe convient particulièrement aux cheveux fins qu'elle étoffe visuellement. À l'Atelier de Camille, nous adaptons la longueur selon la forme de votre visage pour un résultat harmonieux.</p>

<h2>Le dégradé masculin revisité</h2>

<p>Côté homme, le dégradé reste incontournable mais évolue vers des transitions plus douces. Le « mid fade » avec du volume sur le dessus permet de coiffer facilement au quotidien. Nos clients rennais apprécient cette coupe pour son entretien minimal et son allure soignée, aussi bien au bureau que le week-end sur les bords de la Vilaine.</p>

<h2>La frange rideau, toujours plébiscitée</h2>

<p>La frange rideau s'est installée durablement dans les salons de coiffure à Rennes. Elle encadre le visage avec douceur, s'adapte à presque toutes les longueurs et se coiffe en quelques minutes. C'est une option idéale pour changer de tête sans couper drastiquement. Camille recommande de l'associer à un balayage naturel pour un effet lumineux.</p>

<p>Envie de trouver la coupe qui vous correspond ? Prenez rendez-vous à L'Atelier de Camille, au cœur de Rennes, et laissez-vous conseiller par notre équipe passionnée.</p>`,
      },
      {
        id: "balayage-naturel-rennes",
        titre: "Le balayage naturel : la technique préférée des Rennaises",
        metaTitle: "Balayage naturel Rennes | L'Atelier de Camille",
        metaDescription: "Le balayage naturel main levée à Rennes : technique, entretien et conseils par Camille, coiffeuse coloriste au cœur de Rennes.",
        motCle: "balayage naturel Rennes",
        date: "2025-02-20",
        contenu: `<h1>Le balayage naturel : la technique préférée des Rennaises</h1>

<p>Parmi toutes les techniques de coloration proposées à L'Atelier de Camille à Rennes, le balayage naturel est de loin la plus demandée. Cette méthode main levée permet d'obtenir un résultat lumineux et subtil, comme éclairé par le soleil. Voici pourquoi nos clientes en sont fans et comment en prendre soin.</p>

<h2>Qu'est-ce que le balayage main levée ?</h2>

<p>Contrairement aux mèches traditionnelles réalisées au papier aluminium, le balayage main levée consiste à appliquer la coloration directement au pinceau sur les mèches sélectionnées. Le geste est libre, ce qui crée des reflets irréguliers et donc plus naturels. Chaque balayage est unique puisqu'il s'adapte à la couleur de base, à la texture du cheveu et à la carnation de chaque cliente.</p>

<h2>L'entretien au quotidien</h2>

<p>L'un des grands avantages du balayage naturel est son entretien réduit. La repousse est discrète puisque la coloration ne commence pas à la racine. En moyenne, un rendez-vous tous les trois à quatre mois suffit pour rafraîchir les reflets. Entre deux visites, nous recommandons un shampoing sans sulfate et un soin hydratant hebdomadaire pour préserver l'éclat des reflets.</p>

<h2>Pourquoi choisir L'Atelier de Camille pour votre balayage à Rennes ?</h2>

<p>Camille s'est formée aux techniques de coloration les plus récentes et utilise des produits respectueux de la fibre capillaire, notamment les soins Olaplex qui protègent le cheveu pendant la décoloration. Le salon, situé rue de la Monnaie en plein centre de Rennes, offre un cadre intimiste où chaque rendez-vous est un moment privilégié. Prenez le temps de discuter avec Camille de vos envies : elle saura trouver la nuance parfaite pour sublimer votre style.</p>

<p>Prête à illuminer vos cheveux ? Contactez L'Atelier de Camille pour réserver votre créneau balayage à Rennes.</p>`,
      },
      {
        id: "soin-keratine-rennes",
        titre: "Soin kératine à Rennes : redonner vie à vos cheveux",
        metaTitle: "Soin kératine Rennes | L'Atelier de Camille",
        metaDescription: "Découvrez le soin restructurant kératine proposé à Rennes par L'Atelier de Camille. Cheveux lisses, brillants et protégés.",
        motCle: "soin kératine Rennes",
        date: "2025-01-25",
        contenu: `<h1>Soin kératine à Rennes : redonner vie à vos cheveux</h1>

<p>Les cheveux abîmés, cassants ou ternes sont l'une des préoccupations les plus fréquentes exprimées par les clientes de L'Atelier de Camille à Rennes. Le soin restructurant à la kératine est une réponse efficace et durable à ces problématiques. Explications sur cette technique et ses bienfaits.</p>

<h2>Comment fonctionne le soin kératine ?</h2>

<p>La kératine est une protéine naturellement présente dans le cheveu. Avec le temps, les agressions extérieures — chaleur du sèche-cheveux, pollution urbaine, colorations répétées — dégradent cette protéine et fragilisent la fibre capillaire. Le soin kératine professionnel vient combler les brèches en déposant de la kératine sur la surface du cheveu et en la scellant grâce à la chaleur contrôlée du fer à lisser.</p>

<h2>Les résultats concrets</h2>

<p>Dès la première séance de 30 minutes, les cheveux retrouvent souplesse et brillance. Les frisottis sont maîtrisés, le coiffage quotidien devient plus simple et le cheveu est protégé pour les semaines suivantes. Le résultat dure en moyenne six à huit semaines, selon la nature du cheveu et la fréquence des shampoings. Nos clientes rennaises constatent une vraie différence dès la sortie du salon.</p>

<h2>Le soin kératine à L'Atelier de Camille</h2>

<p>À L'Atelier de Camille, le soin kératine est proposé à 30 € pour une séance complète. Camille utilise des produits professionnels formulés sans formaldéhyde, adaptés à tous les types de cheveux. Le soin peut être réalisé seul ou en complément d'une coloration pour renforcer la fibre après le processus chimique. N'hésitez pas à demander conseil lors de votre prochaine visite dans notre salon de coiffure au centre de Rennes.</p>

<p>Vos cheveux méritent le meilleur soin. Rendez-vous rue de la Monnaie à Rennes pour une consultation personnalisée.</p>`,
      },
      {
        id: "coiffeur-centre-ville-rennes",
        titre: "Trouver un bon coiffeur au centre-ville de Rennes",
        metaTitle: "Coiffeur centre-ville Rennes | L'Atelier de Camille",
        metaDescription: "À la recherche d'un coiffeur au centre-ville de Rennes ? L'Atelier de Camille vous accueille rue de la Monnaie. Coupes, colorations, soins.",
        motCle: "coiffeur centre-ville Rennes",
        date: "2025-01-05",
        contenu: `<h1>Trouver un bon coiffeur au centre-ville de Rennes</h1>

<p>Choisir son coiffeur est une décision importante : c'est une personne à qui l'on confie son image. Au centre-ville de Rennes, les options ne manquent pas, mais tous les salons ne se valent pas. Voici les critères qui comptent vraiment et ce qui fait la différence à L'Atelier de Camille.</p>

<h2>L'écoute, premier critère de qualité</h2>

<p>Un bon coiffeur ne se contente pas d'exécuter une coupe : il écoute. Chez L'Atelier de Camille, chaque rendez-vous commence par un échange approfondi. Camille prend le temps de comprendre vos envies, votre mode de vie et vos habitudes de coiffage. Une mère de famille pressée le matin n'a pas les mêmes besoins qu'une étudiante qui aime varier les styles. Cette écoute permet de proposer une coupe réellement adaptée, que vous saurez reproduire chez vous.</p>

<h2>Un emplacement pratique au cœur de Rennes</h2>

<p>Situé au 14 rue de la Monnaie, L'Atelier de Camille est facilement accessible à pied depuis la place de la Mairie, le métro République ou la gare. Le quartier regorge de commerces et de cafés, ce qui permet de combiner votre rendez-vous coiffeur avec d'autres courses. Le jeudi, le salon reste ouvert jusqu'à 20h pour celles et ceux qui travaillent en journée.</p>

<h2>Des tarifs transparents et accessibles</h2>

<p>À L'Atelier de Camille, les prix sont affichés clairement : coupe femme à 40 €, coupe homme à 25 €, coloration complète à 65 €. Pas de mauvaise surprise à la caisse. Chaque prestation inclut un shampoing et un coiffage soigné. Camille propose également des coupes enfant à 18 € pour toute la famille.</p>

<p>Vous cherchez un coiffeur de confiance au centre-ville de Rennes ? Poussez la porte de L'Atelier de Camille et découvrez un salon où votre style est la priorité.</p>`,
      },
      {
        id: "entretenir-couleur-cheveux-rennes",
        titre: "Comment entretenir sa couleur entre deux visites au salon",
        metaTitle: "Entretenir couleur cheveux Rennes | Atelier de Camille",
        metaDescription: "Conseils pratiques pour préserver votre coloration entre deux rendez-vous. Par Camille, coloriste à Rennes.",
        motCle: "entretenir couleur cheveux Rennes",
        date: "2024-12-10",
        contenu: `<h1>Comment entretenir sa couleur entre deux visites au salon</h1>

<p>Vous venez de quitter L'Atelier de Camille à Rennes avec une coloration éclatante. Mais comment faire durer cette couleur le plus longtemps possible ? Voici les conseils de Camille, coloriste professionnelle, pour préserver l'intensité de vos reflets entre deux rendez-vous.</p>

<h2>Espacer les shampoings et choisir les bons produits</h2>

<p>Le shampoing est le principal facteur de dégorgement de la couleur. Idéalement, limitez-vous à deux ou trois shampoings par semaine. Optez pour un shampoing sans sulfate, formulé spécifiquement pour les cheveux colorés. Les sulfates sont des agents lavants puissants qui ouvrent les écailles du cheveu et laissent échapper les pigments de coloration. Un shampoing doux préserve la couleur tout en nettoyant efficacement.</p>

<h2>Protéger ses cheveux de la chaleur et du soleil</h2>

<p>Le sèche-cheveux, le lisseur et le boucleur sont des alliés du coiffage, mais ils accélèrent la décoloration lorsqu'ils sont utilisés à température maximale. Appliquez systématiquement un protecteur thermique avant tout coiffage à chaud. En été à Rennes — oui, il fait beau parfois — un spray protecteur UV évitera à votre couleur de virer sous l'effet du soleil, notamment sur les balayages et les mèches claires.</p>

<h2>Le soin entre deux rendez-vous</h2>

<p>Un masque nourrissant une fois par semaine aide à maintenir l'hydratation du cheveu coloré. Camille recommande de laisser poser le soin au moins cinq minutes sous une serviette tiède pour optimiser la pénétration des actifs. Pour les clientes de L'Atelier de Camille qui ont opté pour un soin kératine en salon, un masque à la kératine à domicile prolonge les effets du traitement.</p>

<p>Besoin de raviver votre couleur ? Prenez rendez-vous à L'Atelier de Camille, au 14 rue de la Monnaie à Rennes, pour une retouche coloration ou un soin gloss repigmentant.</p>`,
      },
    ],
    formspreeId: undefined,
  },
];
