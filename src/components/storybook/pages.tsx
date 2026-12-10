import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { IMG, LOCATION, ROUTES, sm, STUDIO, waLink } from "../../data/site";
import type { StoryText } from "../../i18n/storybook";
import { Arrow } from "../Arrow";

/** Which side of the spread a page is on. "single" = phone, one page at a time. */
export type Side = "left" | "right" | "single";

export type StoryPage = {
  id: string;
  /** Chapter number this page opens (shown in the contents). */
  chapter?: { n: number; title: string };
  /** Hard cover (front or back): no paper, no page number. */
  cover?: boolean;
  render: (side: Side, pageNo: number) => ReactNode;
};

/* ---------------- building blocks ---------------- */

/** One sheet of paper: cream, a soft shadow towards the spine, running header and page number. */
function Paper({ side, pageNo, running, children }: { side: Side; pageNo: number; running: string; children: ReactNode }) {
  const gutter =
    side === "left"
      ? "bg-[linear-gradient(to_left,rgba(60,40,10,0.18),rgba(60,40,10,0.04)_7%,transparent_14%)]"
      : "bg-[linear-gradient(to_right,rgba(60,40,10,0.18),rgba(60,40,10,0.04)_7%,transparent_14%)]";
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#fbf5e8] text-[#3b3222] [container-type:size]">
      {/* paper grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(120,90,40,0.07)_1px,transparent_1px),radial-gradient(rgba(120,90,40,0.05)_1px,transparent_1px)] [background-position:0_0,7px_11px] [background-size:13px_13px,17px_17px]"
      />
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${gutter}`} />
      <div className="relative flex h-full flex-col px-[8cqw] pb-[6cqw] pt-[6.5cqw]">
        <p
          className={`font-display text-[clamp(9px,2.3cqw,12px)] italic tracking-wide text-[#a08a60] ${side === "left" ? "text-left" : "text-right"}`}
        >
          {running}
        </p>
        <div className="mt-[3cqw] flex min-h-0 flex-1 flex-col">{children}</div>
        <p className={`mt-[2cqw] font-display text-[clamp(10px,2.4cqw,13px)] text-[#a08a60] ${side === "left" ? "text-left" : "text-right"}`}>
          {pageNo}
        </p>
      </div>
    </div>
  );
}

/** A photo in a white frame with two strips of tape, slightly tilted like in a travel diary. */
function Photo({
  src,
  alt,
  pos = "50% 40%",
  ratio = "4/3",
  tilt = 0,
  caption,
  className = "w-full",
  imgH,
}: {
  src: string;
  alt: string;
  pos?: string;
  ratio?: string;
  tilt?: number;
  caption?: string;
  className?: string;
  /** Fixed photo height as a share of the page height (cqh), so busy pages never overflow. */
  imgH?: number;
}) {
  return (
    <figure className={`relative mx-auto ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="bg-white p-[2.2cqw] pb-[2.6cqw] shadow-[0_6px_18px_-8px_rgba(60,40,10,0.45)]">
        <img
          src={sm(src)}
          srcSet={`${sm(src)} 720w, ${src} 1600w`}
          sizes="(min-width: 900px) 520px, 90vw"
          alt={alt}
          loading="lazy"
          draggable={false}
          className="block w-full object-cover"
          style={imgH ? { height: `${imgH}cqh`, objectPosition: pos } : { aspectRatio: ratio, objectPosition: pos }}
        />
        {caption && (
          <figcaption className="mt-[1.8cqw] text-center font-display text-[clamp(10px,2.7cqw,14px)] italic leading-snug text-[#5a4a30]">
            {caption}
          </figcaption>
        )}
      </div>
      <span aria-hidden className="absolute -top-[1.6cqw] left-[12%] h-[4cqw] w-[16cqw] -rotate-6 bg-[#e8c48a]/70" />
      <span aria-hidden className="absolute -top-[1.6cqw] right-[12%] h-[4cqw] w-[16cqw] rotate-6 bg-[#b9c7a8]/70" />
    </figure>
  );
}

function ChapterHead({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <p className="text-[clamp(9px,2.2cqw,12px)] font-bold uppercase tracking-[0.28em] text-[#c26a24]">{label}</p>
      <h3 className="mt-[1.2cqw] font-display text-[clamp(20px,7.4cqw,42px)] font-light italic leading-[1.02] text-[#2e3a2f]">{title}</h3>
      <span aria-hidden className="mt-[2cqw] block h-px w-[18cqw] bg-[#c26a24]/60" />
    </div>
  );
}

function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[clamp(11px,3cqw,16px)] leading-[1.55] text-[#4a3f2c] ${className}`}>{children}</p>;
}

/** A round postal-style stamp, e.g. "ANTWERPEN · 2100". */
function Stamp({ text, className = "" }: { text: string; className?: string }) {
  const id = `stamp-${text.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={`pointer-events-none absolute w-[17cqw] -rotate-12 text-[#c26a24]/70 ${className}`}>
      <defs>
        <path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 4" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="2" />
      <text fontSize="12.5" fontWeight="700" letterSpacing="3" fill="currentColor" fontFamily="sans-serif">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
      <path d="M60 44 L72 60 L60 76 L48 60 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="relative font-display text-[clamp(14px,4.6cqw,26px)] font-light italic leading-snug text-[#2e3a2f]">
      <span aria-hidden className="absolute -left-[4cqw] -top-[3cqw] font-display text-[12cqw] leading-none text-[#c26a24]/35">
        “
      </span>
      {children}
    </blockquote>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="font-display text-[clamp(11px,3.1cqw,17px)] italic leading-snug text-[#7a5a2c]">{children}</p>;
}

/** Hard cover: dark green linen with gold lines. */
function Cover({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#22301f] text-[#f1dfb0] [container-type:size]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_3px),repeating-linear-gradient(90deg,rgba(0,0,0,0.12)_0_1px,transparent_1px_3px)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-[4cqw] rounded-[1cqw] border border-[#d9b871]/60" />
      <div aria-hidden className="pointer-events-none absolute inset-[5.5cqw] rounded-[0.6cqw] border border-[#d9b871]/30" />
      <div className="relative flex h-full flex-col items-center justify-center px-[12cqw] text-center">{children}</div>
    </div>
  );
}

function Diamond({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <path d="M20 3 L35 20 L20 37 L5 20 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 20 H35 M20 3 L14 20 L20 37 L26 20 Z" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/* ---------------- the pages ---------------- */

export function buildPages(s: StoryText): StoryPage[] {
  const b = s.book;
  const paper = (content: (side: Side) => ReactNode) => (side: Side, pageNo: number) => (
    <Paper side={side} pageNo={pageNo} running={s.running}>
      {content(side)}
    </Paper>
  );
  const ctaCls =
    "inline-flex items-center justify-center gap-2 rounded-full px-[4cqw] py-[2.4cqw] text-[clamp(9px,2.4cqw,13px)] font-bold uppercase tracking-[0.14em] transition-colors";

  return [
    {
      id: "cover",
      cover: true,
      render: () => (
        <Cover>
          <Diamond className="h-[12cqw] w-[12cqw] text-[#d9b871]" />
          <p className="mt-[4cqw] text-[clamp(9px,2.4cqw,13px)] font-bold uppercase tracking-[0.34em] text-[#d9b871]">Diamond Yoga · 2LovingHands</p>
          <h2 className="mt-[4cqw] font-display text-[clamp(26px,10cqw,58px)] font-light italic leading-[1.02] text-[#f6e7c1]">{b.coverTitle}</h2>
          <div className="mt-[6cqw] h-[34cqw] w-[28cqw] overflow-hidden rounded-[50%] border-[0.8cqw] border-[#d9b871]/70">
            <img src={sm(IMG.portrait)} alt="Linda Donkers" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} />
          </div>
          <p className="mt-[6cqw] max-w-[60cqw] font-display text-[clamp(12px,3.4cqw,19px)] italic leading-snug text-[#f1dfb0]/85">{b.coverSub}</p>
          <p className="mt-[7cqw] inline-flex items-center gap-2 text-[clamp(9px,2.4cqw,12px)] font-bold uppercase tracking-[0.24em] text-[#d9b871]">
            {b.coverOpen} <Arrow className="h-[1em] w-[1em]" />
          </p>
        </Cover>
      ),
    },
    {
      id: "letter",
      render: paper(() => (
        <div className="flex h-full flex-col justify-center">
          <p className="font-display text-[clamp(18px,6cqw,34px)] italic text-[#2e3a2f]">{b.letterHello}</p>
          {b.letter.map((p) => (
            <Body key={p} className="mt-[4cqw]">
              {p}
            </Body>
          ))}
          <p className="mt-[7cqw] font-display text-[clamp(12px,3.2cqw,17px)] italic text-[#5a4a30]">{b.letterSign}</p>
          <p className="mt-[1cqw] font-display text-[clamp(26px,10cqw,52px)] italic leading-none text-[#c26a24] [font-variation-settings:'SOFT'_100,'WONK'_1]">
            Linda
          </p>
        </div>
      )),
    },
    {
      id: "studio",
      chapter: { n: 1, title: b.studioTitle },
      render: paper(() => (
        <div className="relative flex h-full flex-col">
          <ChapterHead label={s.chapter(1)} title={b.studioTitle} />
          <Body className="mt-[4cqw] pr-[8cqw]">{b.studioText}</Body>
          <div className="mt-auto pt-[5cqw]">
            <Photo src={IMG.studioRoom} alt={b.studioCaption} ratio="3/2" tilt={-1.5} caption={b.studioCaption} />
          </div>
          <Stamp text="ANTWERPEN · 2100 · " className="right-[-3cqw] top-[0cqw]" />
        </div>
      )),
    },
    {
      id: "altar",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[4cqw]">
          <Photo src={IMG.studioAltar} alt={b.altarCaption} imgH={27} tilt={1.8} caption={b.altarCaption} className="w-[88%]" />
          <Note>{b.studioNote}</Note>
          <Photo src={IMG.studioLight} alt={b.lightCaption} imgH={24} tilt={-2} caption={b.lightCaption} className="ml-auto w-[80%]" />
        </div>
      )),
    },
    {
      id: "hands",
      chapter: { n: 2, title: b.handsTitle },
      render: paper(() => (
        <div className="flex h-full flex-col">
          <ChapterHead label={s.chapter(2)} title={b.handsTitle} />
          <Body className="mt-[4cqw]">{b.handsText}</Body>
          <div className="mt-auto pt-[5cqw]">
            <Photo src={IMG.studioLegs} alt={b.legsCaption} ratio="4/3" pos="60% 40%" tilt={1.2} caption={b.legsCaption} />
          </div>
        </div>
      )),
    },
    {
      id: "legs",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[3cqw]">
          <Photo src={IMG.studioCalves} alt={b.calvesCaption} imgH={27} tilt={-1.6} caption={b.calvesCaption} className="w-[86%]" />
          <div className="flex items-end gap-[5cqw]">
            <Photo src={IMG.studioFeet} alt={b.feetCaption} imgH={33} pos="50% 45%" tilt={2.2} caption={b.feetCaption} className="mx-0 w-[52%] shrink-0" />
            <div className="min-w-0 flex-1 pb-[4cqw]">
              <Note>{b.handsNote}</Note>
            </div>
          </div>
        </div>
      )),
    },
    {
      id: "shoulder",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[5cqw]">
          <Photo src={IMG.studioShoulder} alt={b.shoulderQuote} imgH={50} pos="45% 45%" tilt={-1.2} className="w-[78%]" />
          <div className="pl-[4cqw]">
            <Quote>{b.shoulderQuote}</Quote>
          </div>
        </div>
      )),
    },
    {
      id: "chinei",
      chapter: { n: 3, title: b.chineiTitle },
      render: paper(() => (
        <div className="flex h-full flex-col">
          <ChapterHead label={s.chapter(3)} title={b.chineiTitle} />
          <Body className="mt-[4cqw]">{b.chineiText}</Body>
          <div className="mt-auto pt-[4cqw]">
            <Photo src={IMG.chinei} alt={b.chineiTitle} ratio="4/3" pos="50% 30%" tilt={1.4} />
          </div>
        </div>
      )),
    },
    {
      id: "satnam",
      chapter: { n: 4, title: b.satnamTitle },
      render: paper(() => (
        <div className="flex h-full flex-col">
          <ChapterHead label={s.chapter(4)} title={b.satnamTitle} />
          <Body className="mt-[4cqw]">{b.satnamText}</Body>
          <div className="mt-auto pt-[4cqw]">
            <Photo src={IMG.satnam} alt={b.satnamTitle} ratio="4/3" pos="50% 55%" tilt={-1.4} />
          </div>
        </div>
      )),
    },
    {
      id: "cleansing",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[4cqw]">
          <Photo src={IMG.studioCleansing} alt={b.cleansingCaption} imgH={50} pos="45% 40%" tilt={1.6} caption={b.cleansingCaption} className="w-[84%]" />
          <Note>{b.cleansingNote}</Note>
        </div>
      )),
    },
    {
      id: "yoga",
      chapter: { n: 5, title: b.yogaTitle },
      render: paper(() => (
        <div className="flex h-full flex-col">
          <ChapterHead label={s.chapter(5)} title={b.yogaTitle} />
          <Body className="mt-[4cqw]">{b.yogaText}</Body>
          <div className="mt-auto pt-[4cqw]">
            <Photo src={IMG.arms} alt={b.yogaTitle} ratio="3/2" pos="50% 30%" tilt={-1.2} />
          </div>
        </div>
      )),
    },
    {
      id: "kriya",
      render: paper(() => (
        <div className="flex h-full items-center gap-[4cqw]">
          <Photo src={IMG.twist} alt={b.twistCaption} imgH={44} pos="50% 10%" tilt={-2.4} caption={b.twistCaption} className="w-1/2" />
          <Photo src={IMG.selflove} alt={b.selfloveCaption} imgH={44} pos="50% 24%" tilt={2.2} caption={b.selfloveCaption} className="mt-[14cqw] w-1/2" />
        </div>
      )),
    },
    {
      id: "gong",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[5cqw]">
          <div className="pr-[2cqw] pt-[4cqw]">
            <Quote>{b.gongQuote}</Quote>
          </div>
          <Photo src={IMG.happy} alt={b.gongCaption} imgH={40} pos="50% 15%" tilt={1.6} caption={b.gongCaption} />
        </div>
      )),
    },
    {
      id: "india",
      chapter: { n: 6, title: b.indiaTitle },
      render: paper(() => (
        <div className="relative flex h-full flex-col">
          <ChapterHead label={s.chapter(6)} title={b.indiaTitle} />
          <Body className="mt-[4cqw] pr-[8cqw]">{b.indiaText}</Body>
          <div className="mt-auto pt-[4cqw]">
            <Photo src={IMG.goldenTemple} alt={b.templeCaption} ratio="4/3" pos="50% 45%" tilt={-1.5} caption={b.templeCaption} />
          </div>
          <Stamp text="INDIA · AMRITSAR · " className="right-[-3cqw] top-[0cqw]" />
        </div>
      )),
    },
    {
      id: "sari",
      render: paper(() => (
        <div className="flex h-full items-center gap-[4cqw]">
          <Photo src={IMG.sari} alt={b.sariCaption} imgH={44} pos="50% 6%" tilt={2} caption={b.sariCaption} className="mb-[12cqw] w-1/2" />
          <Photo src={IMG.banyan} alt={b.banyanCaption} imgH={44} pos="50% 70%" tilt={-2.2} caption={b.banyanCaption} className="mt-[12cqw] w-1/2" />
        </div>
      )),
    },
    {
      id: "ayurveda",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[4cqw]">
          <Photo src={IMG.ayurveda} alt={b.ayurvedaCaption} imgH={50} pos="50% 35%" tilt={-1.4} caption={b.ayurvedaCaption} className="w-[80%]" />
          <Note>{b.ayurvedaNote}</Note>
        </div>
      )),
    },
    {
      id: "heart",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[5cqw]">
          <div className="pl-[4cqw] pt-[3cqw]">
            <Quote>{b.heartQuote}</Quote>
          </div>
          <Photo src={IMG.heart} alt={b.heartQuote} imgH={50} pos="50% 22%" tilt={1.8} className="ml-auto w-[74%]" />
        </div>
      )),
    },
    {
      id: "road",
      render: paper(() => (
        <div className="flex h-full flex-col justify-between gap-[4cqw]">
          <Photo src={IMG.indiaPortrait} alt={b.roadCaption} imgH={50} pos="50% 30%" tilt={-1.8} caption={b.roadCaption} className="w-[80%]" />
          <Note>{b.roadNote}</Note>
        </div>
      )),
    },
    {
      id: "end",
      render: paper(() => (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <Diamond className="h-[10cqw] w-[10cqw] text-[#c26a24]" />
          <h3 className="mt-[5cqw] font-display text-[clamp(20px,7cqw,40px)] font-light italic leading-[1.05] text-[#2e3a2f]">{b.endTitle}</h3>
          <Body className="mt-[4cqw] max-w-[62cqw]">{b.endText}</Body>
          <div className="mt-[7cqw] grid w-full max-w-[64cqw] gap-[2.6cqw]">
            <Link to={ROUTES.book} className={`${ctaCls} bg-[#e8762b] text-white hover:bg-[#2e3a2f]`}>
              {b.endBook} <Arrow className="h-[1em] w-[1em]" />
            </Link>
            <Link to={ROUTES.travel} className={`${ctaCls} border-2 border-[#2e3a2f] text-[#2e3a2f] hover:bg-[#2e3a2f] hover:text-white`}>
              {b.endTravel}
            </Link>
            <a href={waLink()} target="_blank" rel="noreferrer" className={`${ctaCls} text-[#2e3a2f] underline underline-offset-4 hover:text-[#e8762b]`}>
              {b.endWhatsapp}
            </a>
          </div>
        </div>
      )),
    },
    {
      id: "back",
      cover: true,
      render: () => (
        <Cover>
          <Diamond className="h-[10cqw] w-[10cqw] text-[#d9b871]" />
          <p className="mt-[6cqw] max-w-[62cqw] font-display text-[clamp(18px,6.4cqw,36px)] font-light italic leading-snug text-[#f6e7c1]">{b.backQuote}</p>
          <div aria-hidden className="mt-[7cqw] h-px w-[24cqw] bg-[#d9b871]/60" />
          <p className="mt-[6cqw] font-display text-[clamp(13px,3.8cqw,20px)] text-[#f1dfb0]">Linda Donkers</p>
          <p className="mt-[1.5cqw] text-[clamp(9px,2.4cqw,13px)] uppercase tracking-[0.24em] text-[#d9b871]">
            {STUDIO} · {LOCATION}
          </p>
        </Cover>
      ),
    },
  ];
}
