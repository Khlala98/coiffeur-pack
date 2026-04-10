import fs from "fs";
import path from "path";
import type { SalonClient } from "@/data/clients";

const CONTENT_DIR = path.join(process.cwd(), "content", "salons");

interface RawSalon {
  nom: string;
  slogan: string;
  ville: string;
  adresse: string;
  telephone: string;
  email: string;
  instagram: string;
  description: string;
  ambiance: string;
  couleurPrimary: string;
  couleurAccent: string;
  couleurBackground: string;
  formspreeId: string;
  gaId: string;
  photos: (string | null)[];
  horaires: { jour: string; heures: string }[];
  services: { nom: string; prix: string; description: string }[];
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
}

function readRawSalon(slug: string): RawSalon | null {
  const filePath = path.join(CONTENT_DIR, slug, "index.json");
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as RawSalon;
}

function toSalonClient(slug: string, raw: RawSalon): SalonClient {
  const horaires: Record<string, string> = {};
  for (const h of raw.horaires) {
    horaires[h.jour] = h.heures;
  }

  const photos = raw.photos.filter((p): p is string => p !== null && p !== "");

  return {
    slug,
    nom: typeof raw.nom === "string" ? raw.nom : (raw.nom as { name: string }).name,
    slogan: raw.slogan,
    ville: raw.ville,
    adresse: raw.adresse,
    telephone: raw.telephone,
    email: raw.email,
    instagram: raw.instagram,
    description: raw.description,
    ambiance: raw.ambiance as SalonClient["ambiance"],
    couleurs: {
      primary: raw.couleurPrimary,
      accent: raw.couleurAccent,
      background: raw.couleurBackground,
    },
    photos: photos.length > 0 ? photos : null,
    horaires,
    services: raw.services.map((s) => ({
      nom: s.nom,
      prix: s.prix,
      ...(s.description ? { description: s.description } : {}),
    })),
    avis: raw.avis.map((a) => ({
      prenom: a.prenom,
      texte: a.texte,
      note: a.note ?? 5,
      date: a.date,
    })),
    blog: raw.blog.map((b) => ({
      id: b.id,
      titre: b.titre,
      metaTitle: b.metaTitle,
      metaDescription: b.metaDescription,
      contenu: b.contenu,
      motCle: b.motCle,
      date: b.date,
    })),
    formspreeId: raw.formspreeId || undefined,
    gaId: raw.gaId || undefined,
  };
}

export async function getAllSalons(): Promise<SalonClient[]> {
  const slugs = await getAllSlugs();
  const salons: SalonClient[] = [];

  for (const slug of slugs) {
    const salon = await getSalon(slug);
    if (salon) salons.push(salon);
  }

  return salons;
}

export async function getSalon(slug: string): Promise<SalonClient | null> {
  const raw = readRawSalon(slug);
  if (!raw) return null;
  return toSalonClient(slug, raw);
}

export async function getAllSlugs(): Promise<string[]> {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => fs.statSync(path.join(CONTENT_DIR, f)).isDirectory());
}
