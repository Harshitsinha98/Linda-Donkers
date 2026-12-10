import { Link } from "react-router-dom";
import { useLang } from "../i18n/LanguageContext";
import { MASSAGE_PRICES, ROUTES, TESTIMONIALS, waLink } from "../data/site";
import { fmtEuro, planFor, planLink, usePlans } from "../lib/api";
import { bookLink } from "../lib/booking";
import { Arrow } from "./Arrow";
import { FadeUp, RevealText } from "./Reveal";

/** "60 minutes €100 / 90 minutes €140", optionally each row a booking link for one treatment. */
export function MassagePrices({ treatment, light = false }: { treatment?: string; light?: boolean }) {
  const { t, lang } = useLang();
  return (
    <ul className={`divide-y border-y ${light ? "divide-linen/15 border-linen/15" : "divide-forest/10 border-forest/10"}`}>
      {MASSAGE_PRICES.map((p) => (
        <li key={p.minutes}>
          <Link
            to={bookLink({ tab: "massage", treatment, min: p.minutes })}
            className={`group flex items-baseline justify-between gap-4 py-3.5 transition-colors ${light ? "hover:text-saffron-soft" : "hover:text-saffron"}`}
          >
            <span className="text-[1.02rem]">{t.massage.minutes(p.minutes)}</span>
            <span className="flex items-baseline gap-3">
              <span className="font-display text-3xl">{fmtEuro(p.cents, lang)}</span>
              <Arrow className="h-4 w-4 opacity-40 transition-opacity group-hover:opacity-100" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * The massage packages. When Linda has the matching card on sale (admin → Memberships), the
 * button goes straight to it; otherwise it opens WhatsApp with a ready message.
 */
export function PackageCards({ only }: { only?: string }) {
  const { t, lang } = useLang();
  const o = t.offers;
  const plans = usePlans();
  const list = o.packages.filter((p) => !only || p.key === only);
  return (
    <div className={`grid gap-6 ${list.length > 1 ? "md:grid-cols-2" : ""}`}>
      {list.map((p, i) => {
        const plan = planFor(plans, "massage-90", p.credits);
        const price = plan ? plan.priceCents : p.priceCents;
        const cls =
          "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[0.8rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300";
        return (
          <FadeUp key={p.key} delay={i * 0.08} className="h-full">
            <article className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-9 ${i === 0 ? "bg-forest text-linen" : "bg-linen text-ink ring-1 ring-forest/10"}`}>
              <span className={`text-[0.7rem] font-bold uppercase tracking-[0.24em] ${i === 0 ? "text-saffron-soft" : "text-saffron"}`}>{o.packagesEyebrow}</span>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight">{p.title}</h3>
              <p className={`mt-3 flex-1 ${i === 0 ? "text-linen/75" : "text-forest/70"}`}>{p.text}</p>
              <p className="mt-6 font-display text-4xl">{fmtEuro(price, lang)}</p>
              <div className="mt-6">
                {plan ? (
                  <Link to={planLink(plan)} className={`${cls} ${i === 0 ? "bg-saffron text-linen hover:bg-linen hover:text-ink" : "bg-saffron text-linen hover:bg-forest"}`}>
                    {o.packageCta} <Arrow className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={waLink(o.packageWa(p.title))}
                    target="_blank"
                    rel="noreferrer"
                    className={`${cls} ${i === 0 ? "bg-saffron text-linen hover:bg-linen hover:text-ink" : "bg-saffron text-linen hover:bg-forest"}`}
                  >
                    {plans === null ? o.packageCta : o.packageAsk} <Arrow className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          </FadeUp>
        );
      })}
    </div>
  );
}

/** Christmas offers are shown from 1 November until 6 January. */
export function xmasYear(now = new Date()): number | null {
  const m = now.getMonth();
  if (m === 10 || m === 11) return now.getFullYear();
  if (m === 0 && now.getDate() <= 6) return now.getFullYear() - 1;
  return null;
}

/** Christmas gift cards for a massage or a healing. Hidden outside the Christmas period. */
export function XmasOffers() {
  const { t, lang } = useLang();
  const x = t.xmas;
  const year = xmasYear();
  if (year === null) return null;
  return (
    <section className="relative overflow-hidden bg-[#17432a] py-20 text-white sm:py-28" aria-labelledby="xmas-title">
      {/* Christmas colours: pine green, red and white, with a light snowfall and a red ribbon on top. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(135deg,#c8102e_0_18px,#ffffff_18px_36px)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#fff_1.2px,transparent_1.4px),radial-gradient(#fff_0.8px,transparent_1px)] [background-position:0_0,22px_30px] [background-size:56px_56px,44px_44px]"
      />
      <div aria-hidden className="pointer-events-none absolute -right-10 top-10 select-none text-[9rem] leading-none opacity-90 sm:text-[12rem]">🎄</div>
      <div className="container-x relative">
        <div className="max-w-2xl">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#c8102e] px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-white">
              <span aria-hidden>🌟</span> {x.eyebrow(year)}
            </span>
          </FadeUp>
          <h2 id="xmas-title" className="display-lg mt-5 text-white">
            <RevealText text={x.title} />
            <RevealText text={x.accent} className="italic-accent text-[#ffb3b8]" delay={0.15} />
          </h2>
          <FadeUp delay={0.1}>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/85">{x.text}</p>
            <p aria-hidden className="mt-4 text-2xl tracking-[0.3em]">🎁 🎄 🌟 🎅</p>
          </FadeUp>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {x.items.map((it, i) => (
            <FadeUp key={it.key} delay={i * 0.06} className="h-full">
              <Link
                to={`${ROUTES.gift}?amount=${it.cents}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.6rem] border-2 border-white bg-white p-6 text-[#17432a] transition-colors hover:border-[#c8102e]"
              >
                <span aria-hidden className="absolute right-4 top-4 text-2xl">{["🎁", "🎄", "🌟"][i % 3]}</span>
                <span className="pr-10 font-display text-2xl font-light leading-snug text-ink">{it.title}</span>
                <span className="mt-6 flex items-end justify-between gap-3">
                  <span className="font-display text-4xl text-[#c8102e]">{fmtEuro(it.cents, lang)}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#c8102e] px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white transition-colors group-hover:bg-[#17432a]">
                    {x.cta} <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </FadeUp>
          ))}
        </div>
        <p className="mt-8 max-w-xl text-sm text-white/75">{x.codeNote}</p>
      </div>
    </section>
  );
}

/** Real client quotes from src/data/site.ts. Renders nothing while there are none. */
export function Testimonials() {
  const { t, lang } = useLang();
  const h = t.home;
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section className="relative bg-sand/40 py-20 sm:py-28" aria-labelledby="testimonials-title">
      <div className="container-x">
        <FadeUp>
          <span className="eyebrow">{h.testimonialsEyebrow}</span>
        </FadeUp>
        <h2 id="testimonials-title" className="display-lg mt-5 text-ink">
          <RevealText text={h.testimonialsTitle} />
          <RevealText text={h.testimonialsAccent} className="italic-accent" delay={0.15} />
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((q, i) => (
            <FadeUp key={i} delay={i * 0.06} className="h-full">
              <figure className="flex h-full flex-col rounded-[1.6rem] bg-linen p-7">
                <span className="font-display text-5xl leading-none text-saffron" aria-hidden>“</span>
                <blockquote className="mt-2 flex-1 font-display text-xl font-light italic leading-snug text-ink">{q.quote[lang]}</blockquote>
                <figcaption className="mt-5 text-sm text-forest/70">
                  <span className="font-semibold text-forest">{q.name}</span> · {q.service[lang]}
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
