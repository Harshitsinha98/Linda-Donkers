import { useLang } from "../i18n/LanguageContext";
import { GOOGLE_REVIEWS_URL, LOCATION, MAPS_DIRECTIONS, mapsEmbed, STUDIO } from "../data/site";
import { Arrow } from "./Arrow";

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
    </svg>
  );
}

/**
 * Small Google map of Linda's studio (Diamond Yoga, Unitaslaan 101) with the address and links to
 * the Google reviews and the route planner. The embed shows the Google business card with its rating.
 */
export function LocationMap({ className = "" }: { className?: string }) {
  const { t, lang } = useLang();
  const c = t.contact;
  const link =
    "inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.75rem] font-bold uppercase tracking-[0.14em] transition-colors";
  return (
    <div className={`overflow-hidden rounded-[2rem] bg-linen shadow-[0_30px_80px_-40px_rgba(46,58,47,0.35)] ${className}`}>
      <iframe
        title={c.mapTitle}
        src={mapsEmbed(lang)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block aspect-[4/3] w-full border-0 bg-sand"
        allowFullScreen
      />
      <div className="p-6 sm:p-7">
        <address className="not-italic">
          <span className="block font-display text-2xl text-ink">{STUDIO}</span>
          <span className="mt-1 block text-forest/80">{LOCATION}</span>
        </address>
        <p className="mt-4 text-sm text-forest/70">{c.reviewsText}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className={`${link} bg-saffron text-linen hover:bg-forest`}>
            <Star className="h-4 w-4" /> {c.reviews}
          </a>
          <a href={MAPS_DIRECTIONS} target="_blank" rel="noreferrer" className={`${link} border-2 border-forest text-forest hover:bg-forest hover:text-linen`}>
            {c.route} <Arrow dir="up-right" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
