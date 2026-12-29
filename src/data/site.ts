import legacy from "./legacy.json";
import library from "./library.json";

/* ------------------------------------------------------------------ */
/*  Réglages principaux du site AI Motion Design                       */
/* ------------------------------------------------------------------ */

export const BRAND = "AI Motion Design";
export const OWNER = "Valdes Marco BAWA";

export const CHECKOUT: string = legacy.checkout;
export const PRICE: string = legacy.price;
export const OLD_PRICE = "3 000 FCFA";
export const LOGO: string = legacy.logo;
export const PHOTO: string = legacy.photo;

/** Numéro WhatsApp au format international sans "+" (ex : "22961000000").
 *  Tant qu'il est vide, WhatsApp s'ouvre avec le message prérempli et te laisse choisir le contact. */
export const WHATSAPP_NUMBER = "";
export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Chiffres mis en avant (modifiables ici). */
export const STATS = {
  resources: 110131,
  resourcesLabel: "110 131",
  dayRevenue: 105000,
};

export type Video = {
  provider: "vimeo" | "youtube" | "wistia";
  id: string;
  title: string;
  w: number;
  h: number;
  tag?: string;
  note?: string;
};

export type Shot = { src: string; w: number; h: number; label: string };

export type TemplateItem = {
  id: string;
  title: string;
  cat: string;
  kind: string;
  format: string;
  dur: string;
  desc: string;
  style: string;
  scenes: string[];
};

export type AppItem = {
  title: string;
  kind: string;
  desc: string;
  image?: { src: string; w: number; h: number };
  video?: Video;
  link?: { href: string; label: string };
};

export const portraitVideos = legacy.portrait as Video[];
export const landscapeVideos = legacy.landscape as Video[];
export const appItems = legacy.apps as unknown as AppItem[];
export const socialShots = legacy.social as Shot[];
export const program = legacy.program as { n: string; title: string; text: string; items: string[] }[];
export const services = legacy.services as { i: string; t: string; d: string }[];
export const payMethods = legacy.pays as string[];
export const templateCats = legacy.cats as string[];
export const templates = legacy.templates as TemplateItem[];

/* ---- Réalisations des clients (placées dans la section Réalisations) ---- */
const clientTag = "Client · 9:16";
export const clientVideos: Video[] = [
  { provider: "vimeo", id: "1258418597", title: "Pub réalisée par un apprenant", w: 9, h: 16, tag: "Apprenant · 9:16", note: "Réalisation d’un abonné (Elite Construction)." },
  { provider: "vimeo", id: "1258420020", title: "Nouvelle réalisation d’un apprenant", w: 9, h: 16, tag: "Apprenant · 9:16", note: "Réalisation d’un abonné (Elite Construction)." },
  { provider: "vimeo", id: "1258592490", title: "Nouvelle réalisation client · vidéo 1", w: 9, h: 16, tag: clientTag, note: "Réalisée avec la méthode AI Motion Design." },
  { provider: "vimeo", id: "1258592488", title: "Nouvelle réalisation client · vidéo 2", w: 9, h: 16, tag: clientTag, note: "Réalisée avec la méthode AI Motion Design." },
  { provider: "vimeo", id: "1258592489", title: "Nouvelle réalisation client · vidéo 3", w: 9, h: 16, tag: clientTag, note: "Réalisée avec la méthode AI Motion Design." },
];

/* ---- Vidéos de la formation ---- */
export const trainingVideo: Video = { provider: "vimeo", id: "1255634249", title: "Présentation de la formation AI Motion Design", w: 16, h: 9, tag: "Formation · 16:9" };
export const trainingVertical: Video = { provider: "vimeo", id: "1255655374", title: "Rejoins AI Motion Design", w: 9, h: 16, tag: "9:16" };
export const testimonialVideo: Video = { provider: "youtube", id: "gZ4FBrUZNW4", title: "Son expérience après la formation", w: 16, h: 9, tag: "Témoignage · 16:9" };

/* ---- Preuves d'accompagnement (+ 2 nouveaux témoignages) ---- */
export const proofShots: Shot[] = [
  ...(legacy.proofShots as Shot[]),
  { src: "https://ik.imagekit.io/chsfxgtcb/WhatsApp%20Image%202026-12-29%20at%2021.10.20.jpeg", w: 482, h: 1035, label: "Témoignage · 11 000 FCFA pour 3 vidéos" },
  { src: "https://ik.imagekit.io/chsfxgtcb/WhatsApp%20Image%202026-12-29%20at%2021.10.19.jpeg", w: 482, h: 964, label: "Témoignage · vente grâce à sa vidéo" },
];

/* ---- FAQ ---- */
export const faq = (legacy.faq as { q: string; a: string }[]).map((f) =>
  f.q.startsWith("Je préfère que tu réalises")
    ? {
        ...f,
        a:
          f.a +
          " La livraison se fait le jour même ; en fonction du nombre de commandes en cours, elle peut aller au maximum jusqu’à 2 jours.",
      }
    : f
);
faq.push({
  q: `Pourquoi le prix est-il passé de ${OLD_PRICE} à ${PRICE} ?`,
  a: `Parce que la formation a reçu de nombreuses mises à jour : plus de ${STATS.resourcesLabel} ressources supplémentaires (templates, vidéos, prompts, modèles), mes vidéos à utiliser pour construire ton portfolio, et l’accès à l’une des plus grandes communautés francophones d’Afrique dédiées à la création avec l’IA. Le prix risque encore d’augmenter : profite du tarif actuel.`,
});

/* ---- Bibliothèque (issue de la page AI Motion Lab) ---- */
export type Pack = { t: string; c: string; d: string; cat: string; m: string; mt: "video" | "image" };
export type Resource = { id: string; t: string; d: string; ty: string; pop: boolean; k: string };
export type Media = { f: string; t: string; ty: string };

export const packs = library.packs as Pack[];
export const resources = library.res as Resource[];

export const packCategories: Record<string, string> = {
  templates: "Templates & IA",
  prompts: "Prompts & skills",
  "after-effects": "After Effects",
  flyers: "Motion flyers",
  web: "Animations web",
  videos: "Vidéos & b-roll",
};

export const typeLabels: Record<string, { label: string; code: string }> = {
  "motion-video": { label: "Motion vidéo", code: "VID" },
  "motion-flag": { label: "Motion flyer", code: "FLY" },
  "motion-site": { label: "Motion site", code: "WEB" },
  "motion-saas": { label: "Motion SaaS", code: "SAAS" },
};

/** Aperçus visuels (vidéos et images de la bibliothèque) */
export const previews: { f: string; t: string; ty: "video" | "image" }[] = [
  { f: "preview-6.mp4", t: "Motion graphics · exemple", ty: "video" },
  { f: "preview-1.mp4", t: "Mouvements de caméra · exemple", ty: "video" },
  { f: "preview-8.gif", t: "Galerie de mouvements", ty: "image" },
  { f: "preview-4.webp", t: "Explainer · haute énergie", ty: "image" },
  { f: "preview-2.jpg", t: "Pub flat pop · promo", ty: "image" },
  { f: "preview-3.jpg", t: "Interface SaaS animée", ty: "image" },
  { f: "preview-5.jpg", t: "Galerie After Effects", ty: "image" },
  { f: "preview-7.jpg", t: "Kinetic colorblock", ty: "image" },
];
