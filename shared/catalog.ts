/**
 * Linda's regular offer, shared by the API (seeding, membership rules) and the site/admin
 * (templates, default photos). Prices from Nov 2026.
 *
 * An "offering" is a kind of session (e.g. Lomi Lomi Nui). Every session row stores its
 * offering key, so a membership card can say exactly which sessions it is valid for.
 */

/** The three booking sections on the website. */
export type Section = "yoga" | "massage" | "online";
export const SECTIONS: readonly Section[] = ["yoga", "massage", "online"];

/** Photos from /public/images that can be used as a session or membership cover. */
export const PHOTO_KEYS = [
  "arms", "happy", "smile", "portrait", "twist", "selflove", "waterfall",
  "lomi2", "lomi3", "chinei", "satnam", "heart", "goldenTemple", "indiaPortrait", "sari", "banyan", "ayurveda",
] as const;
export type PhotoKey = (typeof PHOTO_KEYS)[number];

/**
 * Photos that were removed at Linda's request, mapped to the photo that replaces them.
 * Sessions and cards saved earlier may still store the old key.
 */
const LEGACY_PHOTO: Record<string, PhotoKey> = { lomi1: "lomi3" };

/** A stored photo key as a current key ("" when unknown). */
export function normalizePhotoKey(key: string): PhotoKey | "" {
  if ((PHOTO_KEYS as readonly string[]).includes(key)) return key as PhotoKey;
  return LEGACY_PHOTO[key] ?? "";
}

/** Linda's studio. Shown on the site, in emails and on new in-person sessions. */
export const STUDIO_NAME = "Diamond Yoga";
export const STUDIO_ADDRESS = "Unitaslaan 101, 2100 Antwerpen";
/** Venue text of older sessions, before the full address was on the site. */
export const OLD_STUDIO_VENUE = "Diamond Yoga · Deurne (Antwerpen)";

/**
 * Offerings Linda no longer offers (Lomi Lomi Nui is always 90 min, Chi Nei Tsang always 60 min,
 * the Wednesday-morning class moved to Thursday evening). Sessions still linked to them are
 * hidden from the website and can't be booked; existing bookings stay valid.
 */
export const RETIRED_OFFERINGS: readonly string[] = ["lomi-60", "chinei-90", "yoga-group-wed"];

/**
 * Where the subject (Linda's face / hands) is in each photo, as a CSS object-position.
 * Session cards are wide crops; without this, portrait photos get cut to the middle
 * (her torso) instead of her face.
 */
export const PHOTO_FOCUS: Record<PhotoKey, string> = {
  arms: "50% 30%",
  happy: "50% 10%",
  smile: "50% 12%",
  portrait: "50% 38%",
  twist: "50% 8%",
  selflove: "50% 24%",
  waterfall: "50% 48%",
  lomi2: "50% 30%",
  lomi3: "50% 22%",
  chinei: "50% 30%",
  satnam: "50% 45%",
  heart: "50% 22%",
  goldenTemple: "50% 45%",
  indiaPortrait: "50% 30%",
  sari: "50% 6%",
  banyan: "50% 70%",
  ayurveda: "50% 35%",
};

export type Offering = {
  key: string;
  section: Section;
  category: "yoga" | "massage" | "healing";
  titleNl: string;
  titleEn: string;
  descriptionNl: string;
  descriptionEn: string;
  isOnline: boolean;
  durationMin: number;
  priceCents: number;
  capacity: number;
  maxPerBooking: number;
  photo: PhotoKey;
  /** Weekly slot (0 = Sunday … 6 = Saturday, Belgian time). Without it the offering is booked "by appointment". */
  weekly?: { weekday: number; time: string };
};

const GROUP_NL =
  "Samen oefenen in een kleine, warme groep: kriya, ademwerk, mantra, meditatie en gongrelaxatie. Iedereen is welkom, ervaring is niet nodig.";
const GROUP_EN =
  "Practise together in a small, warm group: kriya, breathwork, mantra, meditation and gong relaxation. Everyone is welcome, no experience needed.";
const APPT_NL = "\n\nOp afspraak: geef bij het boeken je voorkeursdag en -uur door, Linda bevestigt het moment persoonlijk.";
const APPT_EN = "\n\nBy appointment: tell Linda your preferred day and time when you book, she confirms the moment personally.";
/** Linda's own text about Sat Nam Rasayan (Dec 2026). */
export const SATNAM_NL =
  "Sat Nam Rasayan is een eeuwenoude yogische vorm van healing uit India en Tibet. Linda gaat in een verhoogde staat van bewustzijn of meditatieve staat in het kosmische veld. Jij hoeft enkel ontspannen te liggen en te ontvangen. Aanwezige blokkades verdwijnen. Spanningen of weerstanden in jezelf of in een situatie worden opgelost.";
export const SATNAM_EN =
  "Sat Nam Rasayan is an ancient yogic form of healing from India and Tibet. Linda enters a heightened state of awareness, a meditative state, in the cosmic field. All you have to do is lie down, relax and receive. Blockages that are present dissolve. Tension or resistance in yourself or in a situation is released.";

export const OFFERINGS: Offering[] = [
  {
    key: "yoga-group-mon",
    section: "yoga",
    category: "yoga",
    titleNl: "Kundalini Yoga groepsles",
    titleEn: "Kundalini Yoga group session",
    descriptionNl: GROUP_NL,
    descriptionEn: GROUP_EN,
    isOnline: false, durationMin: 90, priceCents: 2200, capacity: 10, maxPerBooking: 4,
    photo: "arms",
    weekly: { weekday: 1, time: "19:30" },
  },
  {
    key: "yoga-group-thu",
    section: "yoga",
    category: "yoga",
    titleNl: "Kundalini Yoga groepsles",
    titleEn: "Kundalini Yoga group session",
    descriptionNl: GROUP_NL,
    descriptionEn: GROUP_EN,
    isOnline: false, durationMin: 90, priceCents: 2200, capacity: 10, maxPerBooking: 4,
    photo: "happy",
    weekly: { weekday: 4, time: "19:30" },
  },
  {
    key: "yoga-private",
    section: "yoga",
    category: "yoga",
    titleNl: "Kundalini Yoga privésessie (incl. persoonlijke coaching)",
    titleEn: "Kundalini Yoga private session (personal coaching included)",
    descriptionNl: "Een sessie helemaal op jouw maat, inclusief persoonlijke coaching. Geen vaste dag." + APPT_NL,
    descriptionEn: "A session fully tailored to you, personal coaching included. No fixed day." + APPT_EN,
    isOnline: false, durationMin: 90, priceCents: 9000, capacity: 1, maxPerBooking: 1,
    photo: "smile",
  },
  // Massage lengths (Linda, Dec 2026): Lomi Lomi Nui only 90 min, Chi Nei Tsang only 60 min,
  // M.E.R. 60 or 90 min. 60 min €100, 90 min €140.
  {
    key: "mer",
    section: "massage",
    category: "massage",
    titleNl: "M.E.R. Myo Fascia Energetic Release",
    titleEn: "M.E.R. Myo Fascia Energetic Release",
    descriptionNl:
      "Therapeutische massage: diep fasciawerk waarbij vastgehouden emoties met liefde en aanwezigheid worden aangeraakt. Ideaal bij chronische pijn en om je houding te verbeteren." + APPT_NL,
    descriptionEn:
      "Therapy massage: deep fascia work in which held emotions are touched with love and presence. Ideal for chronic pain and improving posture." + APPT_EN,
    isOnline: false, durationMin: 90, priceCents: 14000, capacity: 1, maxPerBooking: 1,
    photo: "lomi2",
  },
  {
    key: "lomi",
    section: "massage",
    category: "massage",
    titleNl: "Lomi Lomi Nui · Hawaiiaanse oliemassage",
    titleEn: "Lomi Lomi Nui · Hawaiian oil massage",
    descriptionNl: "Een hartopenende ceremonie met lange strijkbewegingen, als de golven van de zee. Altijd 90 minuten." + APPT_NL,
    descriptionEn: "A heart-opening ceremony with long strokes, like the waves of the sea. Always 90 minutes." + APPT_EN,
    isOnline: false, durationMin: 90, priceCents: 14000, capacity: 1, maxPerBooking: 1,
    photo: "lomi3",
  },
  {
    key: "chinei",
    section: "massage",
    category: "massage",
    titleNl: "Taoïstische buik- & orgaanmassage (Chi Nei Tsang)",
    titleEn: "Taoist belly & organ massage (Chi Nei Tsang)",
    descriptionNl: "Een helende massage gecombineerd met drukpunttherapie. Weldadig bij spijsverteringsproblemen en voor de bloedcirculatie. Altijd 60 minuten." + APPT_NL,
    descriptionEn: "A healing massage combined with pressure point therapy. Beneficial for digestive problems and blood circulation. Always 60 minutes." + APPT_EN,
    isOnline: false, durationMin: 60, priceCents: 10000, capacity: 1, maxPerBooking: 1,
    photo: "chinei",
  },
  // The 60-minute M.E.R. Its title starts differently from the 90-minute one on purpose,
  // so the standard-schedule sync never mixes them up.
  {
    key: "mer-60",
    section: "massage",
    category: "massage",
    titleNl: "M.E.R. 60 min · Myo Fascia Energetic Release",
    titleEn: "M.E.R. 60 min · Myo Fascia Energetic Release",
    descriptionNl: "Therapeutische massage van 60 minuten: diep fasciawerk, ideaal bij chronische pijn en om je houding te verbeteren.",
    descriptionEn: "60-minute therapy massage: deep fascia work, ideal for chronic pain and improving posture.",
    isOnline: false, durationMin: 60, priceCents: 10000, capacity: 1, maxPerBooking: 1,
    photo: "lomi2",
  },
  {
    key: "satnam-live",
    section: "massage",
    category: "healing",
    titleNl: "Sat Nam Rasayan healing (live)",
    titleEn: "Sat Nam Rasayan healing (in person)",
    descriptionNl: SATNAM_NL + APPT_NL,
    descriptionEn: SATNAM_EN + APPT_EN,
    isOnline: false, durationMin: 40, priceCents: 4400, capacity: 1, maxPerBooking: 1,
    photo: "satnam",
  },
  {
    key: "yoga-online-en",
    section: "online",
    category: "yoga",
    titleNl: "Kundalini Yoga online groepsles (gratis, in het Engels)",
    titleEn: "Kundalini Yoga online group session (free, in English)",
    descriptionNl: "Gratis online les van 60 minuten. Doe mee van thuis uit, waar je ook bent. Woensdag om 15.30 uur Belgische tijd (20.00 uur in India). De les wordt in het Engels gegeven. Je ontvangt de link in je bevestigingsmail.",
    descriptionEn: "A free 60-minute online class. Join from home, wherever you are. Wednesday at 3.30 pm Brussels time (8 pm in India). This class is taught in English. You'll receive the link in your confirmation email.",
    isOnline: true, durationMin: 60, priceCents: 0, capacity: 20, maxPerBooking: 2,
    photo: "twist",
    weekly: { weekday: 3, time: "15:30" },
  },
  {
    key: "coaching-online",
    section: "online",
    category: "yoga",
    titleNl: "Online coaching één-op-één",
    titleEn: "Online one-to-one coaching",
    descriptionNl: "Een persoonlijke Kundalini Yoga sessie met coaching, online van thuis uit. Op zaterdag om 11.30 uur.",
    descriptionEn: "A personal Kundalini Yoga session with coaching, online from home. On Saturday at 11.30 am.",
    isOnline: true, durationMin: 90, priceCents: 9000, capacity: 1, maxPerBooking: 1,
    photo: "portrait",
    weekly: { weekday: 6, time: "11:30" },
  },
  {
    key: "satnam-online",
    section: "online",
    category: "healing",
    titleNl: "Sat Nam Rasayan healing (online)",
    titleEn: "Sat Nam Rasayan healing (online)",
    descriptionNl: SATNAM_NL + " Online krijg je de healing op afstand; de link staat in je bevestigingsmail." + APPT_NL,
    descriptionEn: SATNAM_EN + " Online you receive the healing from a distance; the link is in your confirmation email." + APPT_EN,
    isOnline: true, durationMin: 40, priceCents: 4400, capacity: 1, maxPerBooking: 1,
    photo: "heart",
  },
];

/**
 * Offering "families" a membership card can be valid for. Keys group the weekly slots of the same class.
 * Retired offerings stay listed inside their family, so cards and bookings made earlier keep working.
 */
export const OFFERING_GROUPS: { key: string; label: string; offerings: string[] }[] = [
  { key: "yoga-group", label: "Kundalini Yoga group session (Mon & Thu)", offerings: ["yoga-group-mon", "yoga-group-thu", "yoga-group-wed"] },
  { key: "yoga-private", label: "Kundalini Yoga private session", offerings: ["yoga-private"] },
  { key: "yoga-online-en", label: "Online group session (free, English)", offerings: ["yoga-online-en"] },
  { key: "coaching-online", label: "Online one-to-one coaching", offerings: ["coaching-online"] },
  { key: "mer", label: "M.E.R. Myo Fascia Energetic Release (90 min)", offerings: ["mer"] },
  { key: "mer-60", label: "M.E.R. 60 min", offerings: ["mer-60"] },
  { key: "lomi", label: "Lomi Lomi Nui (90 min)", offerings: ["lomi", "lomi-60"] },
  { key: "chinei", label: "Chi Nei Tsang (60 min)", offerings: ["chinei", "chinei-90"] },
  { key: "massage-90", label: "Any 90-minute massage (M.E.R., Lomi Lomi Nui)", offerings: ["mer", "lomi", "chinei-90"] },
  { key: "massage-60", label: "Any 60-minute massage (M.E.R., Chi Nei Tsang)", offerings: ["mer-60", "chinei", "lomi-60"] },
  { key: "satnam", label: "Sat Nam Rasayan healing (live & online)", offerings: ["satnam-live", "satnam-online"] },
];

/** Expands a plan's stored scope (group keys and/or offering keys) to offering keys. */
export function expandScope(scope: string[]): Set<string> {
  const out = new Set<string>();
  for (const k of scope) {
    const g = OFFERING_GROUPS.find((x) => x.key === k);
    if (g) g.offerings.forEach((o) => out.add(o));
    else out.add(k);
  }
  return out;
}

export type PlanSeed = {
  nameNl: string;
  nameEn: string;
  descriptionNl: string;
  descriptionEn: string;
  priceCents: number;
  credits: number;
  validityDays: number;
  scope: string[];
  photo: PhotoKey;
  /** Free extra sessions that come with the card, e.g. 1 yoga class with 3 massages. 0 = none. */
  bonusCredits?: number;
  bonusScope?: string[];
};

/** Linda's session cards, created as membership plans. */
export const DEFAULT_PLANS: PlanSeed[] = [
  {
    nameNl: "10-beurtenkaart Kundalini Yoga groepsles",
    nameEn: "10-session card Kundalini Yoga group session",
    descriptionNl: "10 groepslessen van 90 minuten. Een jaar geldig vanaf aankoop.",
    descriptionEn: "10 group sessions of 90 minutes. Valid for one year from purchase.",
    priceCents: 20000, credits: 10, validityDays: 365, scope: ["yoga-group"], photo: "waterfall",
  },
  {
    nameNl: "5-beurtenkaart M.E.R. Myo Fascia Energetic Release",
    nameEn: "5-session card M.E.R. Myo Fascia Energetic Release",
    descriptionNl: "5 therapeutische massages van 90 minuten. Een jaar geldig vanaf aankoop.",
    descriptionEn: "5 therapy massages of 90 minutes. Valid for one year from purchase.",
    priceCents: 60000, credits: 5, validityDays: 365, scope: ["mer"], photo: "lomi2",
  },
  {
    nameNl: "5-beurtenkaart Lomi Lomi Nui",
    nameEn: "5-session card Lomi Lomi Nui",
    descriptionNl: "5 Hawaiiaanse oliemassages van 90 minuten. Een jaar geldig vanaf aankoop.",
    descriptionEn: "5 Hawaiian oil massages of 90 minutes. Valid for one year from purchase.",
    priceCents: 60000, credits: 5, validityDays: 365, scope: ["lomi"], photo: "lomi3",
  },
  {
    nameNl: "3 massages + 1 gratis Kundalini Yoga les",
    nameEn: "3 massages + 1 free Kundalini Yoga class",
    descriptionNl: "3 massages van 90 minuten naar keuze (M.E.R. of Lomi Lomi Nui) en een Kundalini Yoga groepsles cadeau. Een jaar geldig.",
    descriptionEn: "3 massages of 90 minutes of your choice (M.E.R. or Lomi Lomi Nui) and a Kundalini Yoga group class as a gift. Valid for one year.",
    priceCents: 42000, credits: 3, validityDays: 365, scope: ["massage-90"], photo: "lomi3",
    bonusCredits: 1, bonusScope: ["yoga-group"],
  },
  {
    nameNl: "5 massages + 1 gratis Sat Nam Rasayan healing",
    nameEn: "5 massages + 1 free Sat Nam Rasayan healing",
    descriptionNl: "5 massages van 90 minuten naar keuze (M.E.R. of Lomi Lomi Nui) en een Sat Nam Rasayan healing cadeau, live of online. Een jaar geldig.",
    descriptionEn: "5 massages of 90 minutes of your choice (M.E.R. or Lomi Lomi Nui) and a Sat Nam Rasayan healing as a gift, live or online. Valid for one year.",
    priceCents: 60000, credits: 5, validityDays: 365, scope: ["massage-90"], photo: "satnam",
    bonusCredits: 1, bonusScope: ["satnam"],
  },
];

/**
 * Groups the 60- and 90-minute versions of one treatment (and the weekly slots of one class),
 * so the booking page shows "Lomi Lomi Nui" once with a choice of duration.
 */
export function treatmentKey(offering: string): string {
  const base = offering.replace(/-(60|90)$/, "");
  const group = OFFERING_GROUPS.find((g) => g.offerings.includes(base) && !g.key.startsWith("massage-"));
  return group ? group.key : base;
}

/** Section on the website for a session: online first, then by category. */
export function sectionOf(s: { category: string; isOnline: boolean }): Section | "other" {
  if (s.isOnline || s.category === "online") return "online";
  if (["yoga", "gong", "workshop"].includes(s.category)) return "yoga";
  if (["massage", "healing"].includes(s.category)) return "massage";
  return "other";
}
