import { motion } from "framer-motion";
import { useMemo } from "react";
import { useLang } from "../i18n/LanguageContext";
import { STORY } from "../i18n/storybook";
import { RevealText } from "../components/Reveal";
import { StoryBook } from "../components/storybook/StoryBook";
import { buildPages } from "../components/storybook/pages";
import { CtaStrip } from "../components/CtaStrip";
import { usePageTitle } from "../components/usePageTitle";

/** The gallery as a storybook / travel diary with page turns, in Dutch and English. */
export default function Gallery() {
  const { t, lang } = useLang();
  usePageTitle(t.meta.gallery);
  const s = STORY[lang];
  const pages = useMemo(() => buildPages(s), [s]);

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        {/* a warm "table" for the book to lie on */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,#efe3cc_0%,#e7dbc4_45%,#dccdb1_100%)]"
        />
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <motion.span className="eyebrow justify-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              {s.eyebrow}
            </motion.span>
            <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-light leading-[1.02] text-ink">
              <RevealText text={s.title} immediate delay={0.25} />
              <RevealText text={s.accent} immediate delay={0.4} className="italic-accent" />
            </h1>
            <motion.p className="lead mx-auto mt-5 max-w-xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}>
              {s.intro}
            </motion.p>
          </div>
          <motion.div className="mt-12 sm:mt-16" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            <StoryBook key={lang} pages={pages} s={s} />
          </motion.div>
        </div>
      </section>
      <CtaStrip />
    </>
  );
}
