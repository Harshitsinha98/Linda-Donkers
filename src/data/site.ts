import { STUDIO_ADDRESS, STUDIO_NAME } from "../../shared/catalog";

export const EMAIL = "info@lindadonkers.com";
export const WHATSAPP = "32498142845"; // international format, no "+"
export const PHONE_DISPLAY = "+32 498 14 28 45";
export const PHONE_TEL = `tel:+${WHATSAPP}`;
export const waLink = (text?: string) => `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type SocialIcon = "instagram" | "youtube" | "facebook" | "linkedin" | "threads";

/** All of Linda's channels. `label` is the page name shown next to the icon. */
export const SOCIALS: { name: string; label: string; icon: SocialIcon; href: string }[] = [
  { name: "Instagram", label: "@diamondyoga_goldenhands", icon: "instagram", href: "https://www.instagram.com/diamondyoga_goldenhands" },
  { name: "Facebook", label: "Diamond Yoga", icon: "facebook", href: "https://www.facebook.com/kundalinda62" },
  { name: "Facebook", label: "2LovingHands", icon: "facebook", href: "https://www.facebook.com/2lovinghands" },
  { name: "Facebook", label: "Linda Donkers", icon: "facebook", href: "https://www.facebook.com/Kundalinda" },
  { name: "YouTube", label: "@lindadonkers1580", icon: "youtube", href: "https://youtube.com/@lindadonkers1580" },
  { name: "LinkedIn", label: "Linda Donkers", icon: "linkedin", href: "https://www.linkedin.com/in/linda-donkers-454ab1b5" },
  { name: "Threads", label: "@diamondyoga_goldenhands", icon: "threads", href: "https://www.threads.net/@diamondyoga_goldenhands" },
];

export const YOUTUBE = "https://youtube.com/@lindadonkers1580";

/** Where Linda works (her Diamond Yoga studio). Shown on the home page, contact page, booking page and footer. */
export const STUDIO = STUDIO_NAME;
export const LOCATION = STUDIO_ADDRESS;
const MAPS_QUERY = encodeURIComponent(`${STUDIO_NAME}, ${STUDIO_ADDRESS}, België`);
/** Opens Linda's place in Google Maps (her Diamond Yoga business listing, with the reviews). */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
/** Small Google map for an iframe. This embed needs no API key and shows the business card with its star rating. */
export const mapsEmbed = (lang: string) => `https://maps.google.com/maps?q=${MAPS_QUERY}&z=16&hl=${lang}&output=embed`;
/** Route planner to the studio. */
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
/**
 * Google reviews of Diamond Yoga. Replace with the "Ask for reviews" link from Google Business Profile
 * (https://g.page/r/…/review) to send people straight to the review form.
 */
export const GOOGLE_REVIEWS_URL = MAPS_URL;

/** Linda's massage prices: 60 min €100, 90 min €140. */
export const MASSAGE_PRICES = [
  { minutes: 60, cents: 10000 },
  { minutes: 90, cents: 14000 },
] as const;

/** Which lengths each massage has: Lomi Lomi Nui only 90 min, Chi Nei Tsang only 60 min, M.E.R. 60 or 90 min. */
export const MASSAGE_DURATIONS: Record<string, readonly number[]> = {
  lomi: [90],
  mer: [60, 90],
  chinei: [60],
};
export const pricesFor = (treatment: string) => MASSAGE_PRICES.filter((p) => (MASSAGE_DURATIONS[treatment] ?? [60, 90]).includes(p.minutes));
export const HEALING_PRICE_CENTS = 4400;

/**
 * Client testimonials shown on the home and massage pages. Only real quotes, with the client's
 * permission. The section stays hidden while this list is empty.
 * Example: { quote: { nl: "…", en: "…" }, name: "An", service: { nl: "Lomi Lomi Nui", en: "Lomi Lomi Nui" } }
 */
export const TESTIMONIALS: { quote: { nl: string; en: string }; name: string; service: { nl: string; en: string } }[] = [];

export const ROUTES = {
  home: "/",
  about: "/over-linda",
  yoga: "/kundalini-yoga",
  massage: "/massage",
  healing: "/sat-nam-rasayan",
  events: "/evenementen",
  offers: "/aanbod",
  /** The booking page (calendar). The old /agenda addresses redirect here. */
  book: "/boeken",
  agenda: "/agenda",
  booking: "/boeking",
  admin: "/admin",
  travel: "/reizen",
  gallery: "/galerij",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/voorwaarden",
  memberships: "/beurtenkaarten",
  /** Old address of the class cards page, still served (Stripe links, shared links). */
  membershipsOld: "/lidmaatschap",
  gift: "/cadeaubon",
  account: "/account",
} as const;

/** Only Linda's own photos. AI-generated images from the old site are intentionally excluded. */
export const IMG = {
  arms: "/images/linda-arms.webp",
  happy: "/images/linda-happy.webp",
  smile: "/images/linda-smile.webp",
  portrait: "/images/linda-portrait.webp",
  twist: "/images/kundalini-twist.webp",
  selflove: "/images/meditation-selflove.webp",
  waterfall: "/images/waterfall.webp",
  lomi2: "/images/lomi-lomi-2.webp",
  lomi3: "/images/lomi-lomi-3.webp",
  // Linda's photos of Dec 2026 (JPEG, no separate small version).
  chinei: "/images/chi-nei-tsang.jpg",
  satnam: "/images/sat-nam-rasayan.jpg",
  banyan: "/images/india-banyan.webp",
  sari: "/images/india-sari.webp",
  ayurveda: "/images/ayurveda-treatment.webp",
  indiaPortrait: "/images/india-portrait.webp",
  goldenTemple: "/images/india-golden-temple.webp",
  heart: "/images/india-heart.webp",
} as const;

/** Small (720px) version of a .webp photo; other files have no small version and are used as they are. */
export const sm = (src: string) => src.replace(".webp", "-sm.webp");

export type GalleryCat = "yoga" | "massage" | "travel";
export type ImgKey = keyof typeof IMG;
export const GALLERY: { key: ImgKey; src: string; cat: GalleryCat; alt: string; w: number; h: number }[] = [
  { key: "arms", src: IMG.arms, cat: "yoga", alt: "Linda met gespreide armen bij de gong", w: 1600, h: 1067 },
  { key: "selflove", src: IMG.selflove, cat: "yoga", alt: "Self-love meditatie", w: 1067, h: 1600 },
  { key: "chinei", src: IMG.chinei, cat: "massage", alt: "Chi Nei Tsang buikmassage", w: 768, h: 1024 },
  { key: "goldenTemple", src: IMG.goldenTemple, cat: "travel", alt: "Linda bij de Gouden Tempel in Amritsar", w: 1200, h: 1600 },
  { key: "twist", src: IMG.twist, cat: "yoga", alt: "Kundalini schouderdraai", w: 1067, h: 1600 },
  { key: "happy", src: IMG.happy, cat: "yoga", alt: "Linda lacht bij de gong", w: 1600, h: 1067 },
  { key: "heart", src: IMG.heart, cat: "travel", alt: "Linda met hand op het hart in India", w: 1200, h: 1600 },
  { key: "lomi3", src: IMG.lomi3, cat: "massage", alt: "Lomi Lomi Nui massage met onderarmen", w: 791, h: 1600 },
  { key: "satnam", src: IMG.satnam, cat: "massage", alt: "Sat Nam Rasayan healing", w: 1024, h: 768 },
  { key: "banyan", src: IMG.banyan, cat: "travel", alt: "Banyanboom in India", w: 900, h: 1600 },
  { key: "smile", src: IMG.smile, cat: "yoga", alt: "Linda in meditatiehouding", w: 1600, h: 1067 },
  { key: "sari", src: IMG.sari, cat: "travel", alt: "Linda in sari", w: 784, h: 1600 },
  { key: "lomi2", src: IMG.lomi2, cat: "massage", alt: "M.E.R. fasciamassage", w: 960, h: 1280 },
  { key: "waterfall", src: IMG.waterfall, cat: "yoga", alt: "Yoga bij een waterval", w: 270, h: 480 },
  { key: "indiaPortrait", src: IMG.indiaPortrait, cat: "travel", alt: "Linda in India", w: 1193, h: 1600 },
  { key: "ayurveda", src: IMG.ayurveda, cat: "travel", alt: "Ayurveda behandeling", w: 1200, h: 1600 },
  { key: "portrait", src: IMG.portrait, cat: "yoga", alt: "Portret van Linda", w: 1200, h: 1600 },
];
