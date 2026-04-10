import { config, collection, fields } from "@keystatic/core";

export default config({
  storage: {
    kind: "local",
  },
  ui: {
    brand: {
      name: "Studio KT — CMS",
    },
  },
  collections: {
    salons: collection({
      label: "Salons",
      slugField: "nom",
      path: "content/salons/*",
      format: { data: "json" },
      schema: {
        nom: fields.slug({
          name: { label: "Nom du salon" },
        }),
        slogan: fields.text({ label: "Slogan" }),
        ville: fields.text({ label: "Ville" }),
        adresse: fields.text({ label: "Adresse complète" }),
        telephone: fields.text({ label: "Téléphone (format +33...)" }),
        email: fields.text({ label: "Email" }),
        instagram: fields.text({ label: "Instagram (sans @)" }),
        description: fields.text({ label: "Description du salon", multiline: true }),
        ambiance: fields.select({
          label: "Ambiance",
          options: [
            { label: "Moderne", value: "moderne" },
            { label: "Bohème", value: "bohème" },
            { label: "Luxe", value: "luxe" },
            { label: "Urbain", value: "urbain" },
            { label: "Naturel", value: "naturel" },
            { label: "Minimaliste", value: "minimaliste" },
          ],
          defaultValue: "moderne",
        }),
        couleurPrimary: fields.text({
          label: "Couleur primaire (hex)",
          defaultValue: "#2D3436",
        }),
        couleurAccent: fields.text({
          label: "Couleur accent (hex)",
          defaultValue: "#E17055",
        }),
        couleurBackground: fields.text({
          label: "Couleur de fond (hex)",
          defaultValue: "#FAFAFA",
        }),
        formspreeId: fields.text({
          label: "Formspree ID (optionnel)",
        }),
        gaId: fields.text({
          label: "Google Analytics ID (ex: G-XXXXXXXXXX)",
        }),
        photos: fields.array(
          fields.image({
            label: "Photo",
            directory: "public/images/salons",
            publicPath: "/images/salons",
          }),
          {
            label: "Photos du salon",
            itemLabel: () => "Photo",
          }
        ),
        horaires: fields.array(
          fields.object({
            jour: fields.select({
              label: "Jour",
              options: [
                { label: "Lundi", value: "Lundi" },
                { label: "Mardi", value: "Mardi" },
                { label: "Mercredi", value: "Mercredi" },
                { label: "Jeudi", value: "Jeudi" },
                { label: "Vendredi", value: "Vendredi" },
                { label: "Samedi", value: "Samedi" },
                { label: "Dimanche", value: "Dimanche" },
              ],
              defaultValue: "Lundi",
            }),
            heures: fields.text({
              label: "Horaires (ex: 9h-19h ou Fermé)",
            }),
          }),
          {
            label: "Horaires",
            itemLabel: (props) =>
              `${props.fields.jour.value} — ${props.fields.heures.value}`,
          }
        ),
        services: fields.array(
          fields.object({
            nom: fields.text({ label: "Nom du service" }),
            prix: fields.text({ label: "Prix (ex: 40€)" }),
            description: fields.text({
              label: "Description (optionnel)",
            }),
          }),
          {
            label: "Services & Tarifs",
            itemLabel: (props) =>
              `${props.fields.nom.value} — ${props.fields.prix.value}`,
          }
        ),
        avis: fields.array(
          fields.object({
            prenom: fields.text({ label: "Prénom" }),
            texte: fields.text({ label: "Texte de l'avis", multiline: true }),
            note: fields.integer({
              label: "Note (1-5)",
              defaultValue: 5,
              validation: { min: 1, max: 5 },
            }),
            date: fields.text({ label: "Date (AAAA-MM-JJ)" }),
          }),
          {
            label: "Avis clients",
            itemLabel: (props) =>
              `${props.fields.prenom.value} — ${props.fields.note.value}/5`,
          }
        ),
        blog: fields.array(
          fields.object({
            id: fields.text({ label: "Slug de l'article" }),
            titre: fields.text({ label: "Titre" }),
            metaTitle: fields.text({ label: "Meta title (< 60 chars)" }),
            metaDescription: fields.text({
              label: "Meta description (< 155 chars)",
            }),
            contenu: fields.text({
              label: "Contenu HTML",
              multiline: true,
            }),
            motCle: fields.text({ label: "Mot-clé SEO" }),
            date: fields.text({ label: "Date (AAAA-MM-JJ)" }),
          }),
          {
            label: "Articles de blog",
            itemLabel: (props) => props.fields.titre.value ?? "Article",
          }
        ),
      },
    }),
  },
});
