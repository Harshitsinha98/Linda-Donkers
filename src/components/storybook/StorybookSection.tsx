import { useMemo } from "react";
import { useLang } from "../../i18n/LanguageContext";
import { STORY } from "../../i18n/storybook";
import { FadeUp, RevealText } from "../Reveal";
import { StoryBook } from "./StoryBook";
import { buildPages } from "./pages";

/** The storybook as a section on the home page (the same book as on /galerij). */
export function StorybookSection() {
  const { lang } = useLang();
  const s = STORY[lang];
  const pages = useMemo(() => buildPages(s), [s]);
  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="storybook-title">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,#efe3cc_0%,#e7dbc4_45%,#dccdb1_100%)]"
      />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <span className="eyebrow justify-center">{s.homeEyebrow}</span>
          </FadeUp>
          <h2 id="storybook-title" className="display-lg mt-5 text-ink">
            <RevealText text={s.homeTitle} />
            <RevealText text={s.homeAccent} className="italic-accent" delay={0.15} />
          </h2>
          <FadeUp delay={0.1}>
            <p className="lead mx-auto mt-5 max-w-xl">{s.homeIntro}</p>
          </FadeUp>
        </div>
        <FadeUp delay={0.15} className="mt-12">
          <StoryBook key={lang} pages={pages} s={s} />
        </FadeUp>
      </div>
    </section>
  );
}
