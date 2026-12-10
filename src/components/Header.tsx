import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../i18n/LanguageContext";
import { ROUTES, EMAIL } from "../data/site";
import { Logo, PoweredByInfiskies } from "./Logo";
import { Magnetic } from "./Magnetic";
import { setScrollLocked } from "./SmoothScroll";
import { SocialIcons } from "./SocialLinks";

export function LangToggle({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={`relative flex items-center rounded-full border p-1 text-[0.7rem] font-bold tracking-[0.18em] ${
        light ? "border-linen/30 text-linen" : "border-forest/20 text-forest"
      }`}
    >
      {(["nl", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 rounded-full uppercase transition-colors duration-300 ${compact ? "px-2.5 py-1" : "px-3 py-1.5"}`}
          style={{ color: lang === l ? "var(--color-linen)" : undefined }}
        >
          {lang === l && (
            <motion.span
              layoutId={light ? "lang-pill-menu" : compact ? "lang-pill-sm" : "lang-pill"}
              className={`absolute inset-0 -z-10 rounded-full ${light ? "bg-saffron" : "bg-forest"}`}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          {l}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > 400 && v > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    setScrollLocked(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Massage first: it is Linda's main offer. Class cards and gift cards are in the footer.
  const links = [
    { to: ROUTES.massage, label: t.nav.massage },
    { to: ROUTES.healing, label: t.nav.healing },
    { to: ROUTES.yoga, label: t.nav.yoga },
    { to: ROUTES.events, label: t.nav.events },
    { to: ROUTES.travel, label: t.nav.travel },
    { to: ROUTES.gallery, label: t.nav.gallery },
    { to: ROUTES.offers, label: t.nav.offers },
    { to: ROUTES.about, label: t.nav.about },
    { to: ROUTES.contact, label: t.nav.contact },
  ];

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`transition-all duration-500 ${
            scrolled ? "bg-cream/80 py-3 shadow-[0_1px_0_rgba(46,58,47,0.08)] backdrop-blur-xl" : "py-5 sm:py-7"
          }`}
        >
          <div className="container-x flex items-center justify-between gap-3 sm:gap-6">
            <div className="flex min-w-0 flex-col">
              <Link to={ROUTES.home} aria-label="Linda Donkers – home" data-cursor="hover">
                <Logo />
              </Link>
              <div className="pl-0 min-[360px]:pl-10 sm:pl-12">
                <PoweredByInfiskies />
              </div>
            </div>

            <nav className="hidden items-center gap-0 xl:flex 2xl:gap-1" aria-label="Hoofdmenu">
              {links.map((l, i) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `group relative whitespace-nowrap px-[0.45rem] py-2 text-[0.8rem] font-medium 2xl:px-2.5 2xl:text-[0.82rem] transition-colors ${i >= 7 ? "hidden 2xl:block " : ""}${
                      isActive ? "text-saffron" : "text-forest hover:text-saffron"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      <span
                        className={`absolute bottom-1 left-3 right-3 h-px origin-left bg-saffron transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden min-[360px]:block sm:hidden">
                <LangToggle compact />
              </div>
              <div className="hidden sm:block">
                <LangToggle />
              </div>
              <Link
                to={ROUTES.account}
                aria-label={t.nav.account}
                title={t.nav.account}
                className="hidden h-11 w-11 shrink-0 place-items-center sm:grid rounded-full border border-forest/20 text-forest transition-colors hover:border-saffron hover:text-saffron"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="8.5" r="3.6" />
                  <path d="M4.8 19.5c1.3-3.3 4-5 7.2-5s5.9 1.7 7.2 5" />
                </svg>
              </Link>
              <Magnetic>
                <Link
                  to={`${ROUTES.book}?cat=massage`}
                  className="hidden whitespace-nowrap rounded-full bg-saffron px-5 py-3 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-linen transition-colors duration-300 hover:bg-forest lg:inline-flex"
                >
                  {t.nav.bookMassage}
                </Link>
              </Magnetic>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full border border-forest/20 2xl:hidden"
                aria-label={t.nav.menu}
                aria-expanded={open}
              >
                <span className="h-px w-5 bg-forest" />
                <span className="h-px w-3.5 translate-x-[3px] bg-forest" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-forest text-linen"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container-x flex items-center justify-between py-5">
              <div className="flex flex-col">
                <Link to={ROUTES.home}>
                  <Logo light />
                </Link>
                <div className="pl-10 sm:pl-12">
                  <PoweredByInfiskies light />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-linen/30 text-xl"
                aria-label={t.nav.close}
              >
                ×
              </button>
            </div>
            <nav className="container-x flex min-h-0 flex-1 flex-col justify-center gap-1 overflow-y-auto py-4" aria-label="Mobiel menu" data-lenis-prevent>
              {[{ to: ROUTES.home, label: t.nav.home }, { to: ROUTES.book, label: t.nav.book }, ...links, { to: ROUTES.account, label: t.nav.account }].map((l, i) => (
                <div key={l.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, delay: 0.25 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `group flex items-baseline gap-4 font-display text-[clamp(1.8rem,min(8vw,5.2vh),4rem)] font-light leading-[1.15] ${
                          isActive ? "text-saffron-soft" : ""
                        }`
                      }
                    >
                      <span className="font-sans text-xs tracking-widest text-linen/40">{String(i + 1).padStart(2, "0")}</span>
                      <span className="transition-transform duration-500 group-hover:translate-x-3 group-hover:italic">
                        {l.label}
                      </span>
                    </NavLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-linen/15 py-6 text-sm text-linen/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <a href={`mailto:${EMAIL}`} className="hover:text-saffron-soft">
                {EMAIL}
              </a>
              <LangToggle light compact />
              <SocialIcons tone="dark" size="sm" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
