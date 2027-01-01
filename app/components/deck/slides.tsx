// ─── Slide deck — Dual Theme (dark navy / light white) ──────────────────────
// Design language: editorial typography, geometric diagonal cuts, green + blue
// accents, full-bleed photography with edge-confined overlays. Every slide
// renders in either a deep navy (dark) or clean white (light) palette, chosen
// at runtime via the deck theme context provided by DeckPlayer.
//
// Font conventions:
//   font-display (Montserrat) → section headlines, big numbers
//   font-body    (Inter)      → body copy, labels, captions
// Each component fills its parent 1280×720px canvas exactly.

import NextImage, { type ImageProps } from "next/image";
import { createContext, useContext } from "react";

// Every image in the deck must be fetched eagerly so they are all present
// when window.print() fires for the hidden .print-slides section.
function Image(props: ImageProps) {
  return <NextImage {...props} loading="eager" />;
}
import {
  Link2, Users, BadgeCheck, MapPin,
  Phone, Globe, Mail, Building2,
  Monitor, HardHat, ShoppingCart,
  ArrowRight,
} from "lucide-react";
import {
  company, about, vision, capabilities, coreValues,
  whyNGT, projects, team, clients, partners,
  stats, services,
} from "../../data/ngt";

// ─── Design tokens ───────────────────────────────────────────────────────────
const RAW_G = "#a2ce39";   // NGT green (raw)
const GD    = "#7aaa1e";   // green dark
const RAW_BL = "#5971c8";  // NGT blue (raw)
const BLD   = "#3d55b0";   // blue dark

// Themed palette: same semantic slots, two appearances.
// Dark keeps the original navy editorial look; Light renders the deck on white.
type Pal = {
  D0: string; D1: string; D2: string; D3: string; D4: string; D5: string;
  TW: string; T1: string; T2: string; T3: string;
  G: string; BL: string;
  num1: string; num2: string;
  partnerFilter: string;
};

const DARK: Pal = {
  D0: "#0b0f1a", D1: "#0f1526", D2: "#141c32", D3: "#1a2340", D4: "#212d50", D5: "#2a3a62",
  TW: "#ffffff", T1: "#e8ecf4", T2: "#8d9ab8", T3: "#4d5f85",
  G: RAW_G, BL: RAW_BL,
  num1: "rgba(255,255,255,0.18)", num2: "rgba(255,255,255,0.10)",
  partnerFilter: "brightness(0) invert(1)",
};

const LIGHT: Pal = {
  D0: "#ffffff", D1: "#ffffff", D2: "#f6f8fb", D3: "#e7ecf4", D4: "#d9e2ef", D5: "#c9d4e6",
  TW: "#101a33", T1: "#22304f", T2: "#4a5568", T3: "#8b98ad",
  G: GD, BL: BLD,
  num1: "rgba(16,26,51,0.40)", num2: "rgba(16,26,51,0.25)",
  partnerFilter: "none",
};

// ── Deck theme context — provided by DeckPlayer, consumed by every slide ──
export type DeckThemeName = "dark" | "light";
const DeckThemeContext = createContext<DeckThemeName>("dark");

export function DeckThemeProvider({
  theme, children,
}: {
  theme: DeckThemeName;
  children: React.ReactNode;
}) {
  return <DeckThemeContext.Provider value={theme}>{children}</DeckThemeContext.Provider>;
}

function useTheme(): Pal {
  return useContext(DeckThemeContext) === "light" ? LIGHT : DARK;
}

// ─── Shared primitives ───────────────────────────────────────────────────────
const SLIDE: React.CSSProperties = {
  position: "relative", width: 1280, height: 720,
  overflow: "hidden", flexShrink: 0,
  background: "#ffffff",
  fontFamily: "var(--font-body)",
};

function SlideNum({ n }: { n: number }) {
  const t = useTheme();
  const c  = t.num1;
  const c2 = t.num2;
  return (
    <div className="absolute bottom-5 right-7 flex items-baseline gap-[3px] pointer-events-none select-none">
      <span className="font-body font-bold text-[11px]" style={{ color: c }}>
        {String(n).padStart(2, "0")}
      </span>
      <span className="font-body text-[9px]" style={{ color: c2 }}>
        /{String(TOTAL).padStart(2, "0")}
      </span>
    </div>
  );
}

function Eyebrow({ text, color }: { text: string; color?: string }) {
  const t = useTheme();
  const c = color ?? t.G;
  return (
    <div className="flex items-center gap-2 mb-4">
      <div style={{ width: 18, height: 2, background: c, borderRadius: 1, flexShrink: 0 }} />
      <p className="font-body text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: c }}>
        {text}
      </p>
    </div>
  );
}

function DiagBg({ color, opacity = 0.06 }: { color?: string; opacity?: number }) {
  const t = useTheme();
  const c = color ?? t.G;
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        right: -120, bottom: -80, width: 520, height: 520,
        background: `radial-gradient(ellipse at center, ${c} 0%, transparent 70%)`,
        opacity,
      }}
    />
  );
}

// ─── SLIDE 01 · Cover ────────────────────────────────────────────────────────

export function Slide01Cover() {
  const t = useTheme();
  return (
    <div style={{ ...SLIDE, background: t.D0, display: "flex" }}>

      {/* Full-bleed photo right half */}
      <div className="absolute right-0 top-0 bottom-0" style={{ width: "52%" }}>
        <Image src="/data-center-image.jpg" alt="" fill className="object-cover" sizes="52vw" style={{ opacity: 0.9 }} />
        {/* Diagonal mask — left edge */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(105deg, ${t.D0} 0%, ${t.D0} 10%, transparent 42%)`,
        }} />
        {/* Dark vignette right */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to left, ${t.D0}55 0%, transparent 55%)`,
        }} />
      </div>

      {/* Green diagonal stripe */}
      <div className="absolute pointer-events-none" style={{
        left: "42%", top: 0, bottom: 0, width: 4,
        background: `linear-gradient(to bottom, transparent, ${t.G}, transparent)`,
        transform: "skewX(-8deg)",
        opacity: 0.6,
      }} />

      {/* Blue accent glow */}
      <div className="absolute pointer-events-none" style={{
        left: "35%", top: "-30%", width: 300, height: 500,
        background: `radial-gradient(ellipse, ${t.BL}22 0%, transparent 65%)`,
      }} />

      {/* Left content */}
      <div className="relative z-10 flex flex-col justify-between pl-16 pr-10 py-12" style={{ width: "54%" }}>

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 flex-shrink-0">
            <Image src={company.logo} alt="NGT" fill className="object-contain" sizes="36px" />
          </div>
          <div style={{ borderLeft: `1px solid ${t.D4}`, paddingLeft: 12 }}>
            <p className="font-body font-semibold text-[12px] leading-tight" style={{ color: t.TW }}>
              {company.name}
            </p>
            <p className="font-body text-[9px] tracking-[0.2em] mt-0.5" style={{ color: t.T2 }}>
              {company.tagline}
            </p>
          </div>
        </div>

        {/* Hero type */}
        <div>
          <Eyebrow text="Company Profile" color={t.G} />
          <h1
            className="font-display font-black uppercase leading-[0.85] tracking-[-0.03em]"
            style={{ fontSize: "6.5rem", color: t.TW }}>
            NEXT<br />
            <span style={{ color: t.G, WebkitTextStroke: "0px" }}>GENERAL</span><br />
            TRADING
          </h1>
          <div className="flex items-center gap-3 mt-6">
            <div style={{ width: 36, height: 3, background: t.G, borderRadius: 2 }} />
            <div style={{ width: 20, height: 3, background: t.BL, borderRadius: 2 }} />
          </div>
        </div>

        {/* Stats strip */}
        <div className="flex gap-8">
          {stats.map((s, i) => (
            <div key={s.label}>
              <p className="font-display font-black leading-none" style={{ fontSize: "1.75rem", color: i % 2 === 0 ? t.G : t.BL }}>
                {s.value}
              </p>
              <p className="font-body text-[8px] tracking-[0.15em] uppercase mt-1.5" style={{ color: t.T2 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom edge line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL}, transparent)` }} />

      <SlideNum n={1} />
    </div>
  );
}

// ─── SLIDE 02 · About ────────────────────────────────────────────────────────

export function Slide02About() {
  const t = useTheme();
  const pillars = [
    { label: "Technology",   icon: <Monitor   size={12} strokeWidth={1.8} />, color: t.G  },
    { label: "Engineering",  icon: <HardHat   size={12} strokeWidth={1.8} />, color: t.BL },
    { label: "Procurement",  icon: <ShoppingCart size={12} strokeWidth={1.8} />, color: t.G  },
  ];

  return (
    <div style={{ ...SLIDE, background: t.D0 }}>

      {/* ── Full-bleed office photo — left 48% ── */}
      <div className="absolute left-0 top-0 bottom-0" style={{ width: "48%" }}>
        <Image
          src="/Office.jpg"
          alt="NGT Office"
          fill
          className="object-cover"
          sizes="615px"
          quality={90}
        />
        {/* Diagonal right-edge fade */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(100deg, transparent 55%, ${t.D0} 100%)`,
        }} />
        {/* Bottom dark fade */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${t.D0}aa 0%, transparent 32%)`,
        }} />
        {/* Green accent bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: t.G }} />
        {/* Top rule */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: t.G }} />

        {/* Years badge — floating on photo */}
        <div className="absolute bottom-10 left-8 flex flex-col"
          style={{ borderLeft: `3px solid ${t.G}`, paddingLeft: 12 }}>
          <p className="font-display font-black leading-none" style={{ fontSize: "2.8rem", color: t.TW }}>
            10<span style={{ color: t.G }}>+</span>
          </p>
          <p className="font-body text-[9px] font-bold tracking-[0.2em] uppercase mt-1" style={{ color: t.T2 }}>
            Years of Experience
          </p>
        </div>
      </div>

      {/* Left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      {/* ── Right content panel ── */}
      <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-center pl-14 pr-12 py-10"
        style={{ width: "52%" }}>

        <Eyebrow text="Who We Are" color={t.G} />

        <h2 className="font-display font-black leading-[0.88] mb-2"
          style={{ fontSize: "2.8rem", color: t.TW }}>
          About Our<br /><span style={{ color: t.G }}>Company</span>
        </h2>

        {/* Accent lines */}
        <div className="flex items-center gap-2 mb-6">
          <div style={{ width: 32, height: 2, background: t.G, borderRadius: 1 }} />
          <div style={{ width: 18, height: 2, background: t.BL, borderRadius: 1 }} />
        </div>

        {/* Body paragraphs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          {about.body.map((para, i) => (
            <p key={i} className="font-body text-[10.5px] leading-[1.85]" style={{ color: t.T2 }}>
              {para}
            </p>
          ))}
        </div>

        {/* Pillar badges */}
        <div className="flex gap-3 mt-7">
          {pillars.map(({ label, icon, color }) => (
            <div key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{
                background: `${color}12`,
                border: `1px solid ${color}30`,
              }}>
              <span style={{ color }}>{icon}</span>
              <p className="font-body text-[9.5px] font-bold tracking-[0.18em] uppercase"
                style={{ color }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <SlideNum n={2} />
    </div>
  );
}

// ─── SLIDE 03 · Stats & Highlights ───────────────────────────────────────────

export function Slide03Stats() {
  const t = useTheme();
  const highlights = [
    "Full-cycle delivery — design, build, commission, support",
    "Huawei Gold Partner for enterprise infrastructure",
    "Active across government, education, aviation & hospitality",
  ];

  return (
    <div style={{ ...SLIDE, background: t.D0 }}>
      <DiagBg color={t.G} opacity={0.08} />

      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />

      <div className="absolute inset-0 flex items-stretch">

        {/* Left column */}
        <div className="flex-shrink-0 flex flex-col justify-center pl-16 pr-10" style={{ width: "40%", borderRight: `1px solid ${t.D3}` }}>
          <Eyebrow text="By The Numbers" color={t.G} />
          <h2 className="font-display font-black leading-[0.88]" style={{ fontSize: "3.2rem", color: t.TW }}>
            Delivering<br /><span style={{ color: t.G }}>Results</span>
          </h2>
          <div className="mt-5 mb-6" style={{ width: 32, height: 2, background: t.D4 }} />
          <p className="font-body text-[11px] leading-relaxed mb-7" style={{ color: t.T2 }}>
            A decade of technical delivery across Ethiopia's most demanding sectors.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {highlights.map(h => (
              <div key={h} className="flex items-start gap-3">
                <ArrowRight size={11} style={{ color: t.G, flexShrink: 0, marginTop: 3 }} />
                <p className="font-body text-[11px] leading-snug" style={{ color: t.T2 }}>{h}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — 2×2 stat tiles */}
        {(() => {
          const tiles = [
            { photo: "/projects/egp-project.jpg",        accent: t.G  },
            { photo: "/projects/university-network.jpg",  accent: t.BL },
            { photo: "/projects/loft-hotel.jpg",          accent: t.G  },
            { photo: "/projects/yabelo-airport-runway.jpg", accent: t.BL },
          ];
          return (
            <div className="flex-1 grid grid-cols-2 gap-4 p-12">
              {stats.map((s, i) => {
                const { photo, accent } = tiles[i];
                return (
                  <div key={s.label}
                    className="relative flex flex-col justify-end overflow-hidden rounded-xl"
                    style={{ border: `1px solid ${accent}30` }}>

                    {/* Full-bleed background photo */}
                    <Image src={photo} alt="" fill className="object-cover"
                      sizes="200px" style={{ opacity: 0.9 }} />

                    {/* Dark gradient wash — strong only behind the text block */}
                    <div className="absolute inset-0" style={{
                      background: `linear-gradient(to top, ${t.D0}e6 12%, ${t.D0}99 38%, transparent 72%)`,
                    }} />

                    {/* Accent glow at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-[3px]"
                      style={{ background: `linear-gradient(to right, ${accent}, transparent)` }} />

                    {/* Ghost value watermark */}
                    <p className="absolute top-2 right-2 font-display font-black select-none leading-none pointer-events-none"
                      style={{ fontSize: 72, color: `${accent}10`, letterSpacing: "-0.05em", lineHeight: 1 }}>
                      {s.value}
                    </p>

                    {/* Content */}
                    <div className="relative z-10 p-6">
                      <p className="font-display font-black leading-none mb-2"
                        style={{ fontSize: "2.8rem", color: accent }}>
                        {s.value}
                      </p>
                      <p className="font-body text-[10px] font-semibold tracking-[0.18em] uppercase"
                        style={{ color: t.T2 }}>
                        {s.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      <SlideNum n={3} />
    </div>
  );
}

// ─── SLIDE 04 · Vision / Mission / Values ────────────────────────────────────

export function Slide04Vision() {
  const t = useTheme();
  const accents = [t.G, t.BL, t.G];
  return (
    <div style={{ ...SLIDE, background: t.D1 }}>

      {/* Background photo bleed right */}
      <div className="absolute right-0 top-0 bottom-0" style={{ width: "38%" }}>
        <Image src="/addis-ababa-night-city-view.jpg" alt="" fill className="object-cover" sizes="38vw" style={{ opacity: 0.9 }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to right, ${t.D1} 0%, ${t.D1}88 45%, transparent 90%)`,
        }} />
      </div>

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, transparent 60%)` }} />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center pl-16 pr-8" style={{ width: "65%" }}>
        <Eyebrow text="Strategic Direction" color={t.G} />
        <h2 className="font-display font-black leading-[0.88] mb-7"
          style={{ fontSize: "2.9rem", color: t.TW }}>
          Vision, Mission<br /><span style={{ color: t.G }}>&amp; Values</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {vision.items.map((item, i) => (
            <div key={item.number} className="flex gap-5 items-start">
              {/* Number tile */}
              <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center font-display font-black text-[11px] rounded"
                style={{ background: accents[i], color: "#ffffff" }}>
                {item.number}
              </div>
              <div style={{ borderLeft: `2px solid ${t.D4}`, paddingLeft: 16 }}>
                <p className="font-body font-bold text-[10px] tracking-[0.2em] mb-1.5 uppercase"
                  style={{ color: accents[i] }}>
                  {item.title}
                </p>
                <p className="font-body text-[11px] leading-relaxed" style={{ color: t.T2 }}>
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vertical left line */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      <SlideNum n={4} />
    </div>
  );
}

// ─── SLIDE 05 · Corporate Capabilities ───────────────────────────────────────

export function Slide05Capabilities() {
  const t = useTheme();
  const accents = [t.G, t.BL, t.G];
  return (
    <div style={{ ...SLIDE, background: t.D0, display: "flex", flexDirection: "column" }}>

      {/* Header strip */}
      <div className="flex-shrink-0 flex items-end justify-between pl-16 pr-14 pb-5 pt-9"
        style={{ borderBottom: `1px solid ${t.D3}` }}>
        <div>
          <Eyebrow text="What We Do" color={t.G} />
          <h2 className="font-display font-black leading-none"
            style={{ fontSize: "2.3rem", color: t.TW }}>
            Corporate <span style={{ color: t.G }}>Capabilities</span>
          </h2>
        </div>
        <p className="font-body text-[10px] pb-1" style={{ color: t.T3 }}>
          Three integrated practice areas — one seamless partner.
        </p>
      </div>

      {/* Three panels */}
      <div className="flex-1 flex gap-0 overflow-hidden">
        {capabilities.items.map((item, i) => (
          <div key={item.number} className="relative flex-1 flex flex-col overflow-hidden"
            style={{ borderRight: i < 2 ? `1px solid ${t.D3}` : "none" }}>

            {/* Full photo */}
            <div className="absolute inset-0">
              <Image src={item.image} alt={item.title} fill className="object-cover"
                sizes="33vw" style={{ opacity: 0.85 }} />
              <div className="absolute inset-0" style={{
                background: `linear-gradient(to top, ${t.D0}e0 22%, ${t.D0}66 55%, transparent 85%)`,
              }} />
            </div>

            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: accents[i] }} />

            {/* Number */}
            <div className="absolute top-5 left-5 font-display font-black"
              style={{ fontSize: "4rem", color: `${accents[i]}12`, lineHeight: 1, letterSpacing: "-0.04em" }}>
              {item.number}
            </div>

            {/* Content anchored to bottom */}
            <div className="relative z-10 flex flex-col mt-auto p-6">
              <div className="mb-3 w-8 h-8 flex items-center justify-center rounded-lg"
                style={{ background: `${accents[i]}20`, color: accents[i] }}>
                {i === 0 ? <Monitor size={16} strokeWidth={1.6} /> : i === 1 ? <HardHat size={16} strokeWidth={1.6} /> : <ShoppingCart size={16} strokeWidth={1.6} />}
              </div>
              <p className="font-body font-bold text-[10px] tracking-[0.2em] uppercase mb-2"
                style={{ color: accents[i] }}>
                {item.title}
              </p>
              <p className="font-body text-[10.5px] leading-relaxed" style={{ color: t.T2 }}>
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL}, ${t.G})` }} />

      <SlideNum n={5} />
    </div>
  );
}

// ─── SLIDE 06–08 · Services (one slide per category) ────────────────────────

// Shared background photos per service category
const SVC_CONFIG = {
  "ICT Solutions": {
    icon:   <Monitor  size={28} strokeWidth={1.4} />,
    photo:  "/projects/networking.jpg",
    accent: "green",
    tag:    "Service Area 01 / 03",
  },
  "Engineering & Construction": {
    icon:   <HardHat  size={28} strokeWidth={1.4} />,
    photo:  "/yabelo-contractuction-site.jpg",
    accent: "blue",
    tag:    "Service Area 02 / 03",
  },
  "Trading & Procurement": {
    icon:   <ShoppingCart size={28} strokeWidth={1.4} />,
    photo:  "/products/server-hardware.jpg",
    accent: "green",
    tag:    "Service Area 03 / 03",
  },
} as const;

function ServiceSlide({ svcIndex, n }: { svcIndex: number; n: number }) {
  const t = useTheme();
  const svc    = services.items[svcIndex];
  const cfg    = SVC_CONFIG[svc.category as keyof typeof SVC_CONFIG];
  const accent = cfg.accent === "green" ? t.G : t.BL;

  // Split list into two columns of 4
  const col1 = svc.list.slice(0, 4);
  const col2 = svc.list.slice(4);

  return (
    <div style={{ ...SLIDE, background: t.D0, display: "flex" }}>

      {/* ── Full-bleed right photo panel (45%) ── */}
      <div className="absolute right-0 top-0 bottom-0" style={{ width: "45%" }}>
        <Image src={cfg.photo} alt={svc.category} fill className="object-cover"
          sizes="45vw" style={{ opacity: 0.9 }} />
        {/* Left diagonal fade — narrow, blends into the content panel */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(105deg, ${t.D0} 0%, ${t.D0} 8%, transparent 42%)`,
        }} />
        {/* Right vignette */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to left, ${t.D0}77 0%, transparent 45%)`,
        }} />
        {/* Accent color tint */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${accent}22 0%, transparent 60%)`,
        }} />
        {/* Top stripe */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
      </div>

      {/* ── Large ghost category number ── */}
      <div className="absolute right-10 bottom-6 font-display font-black pointer-events-none select-none"
        style={{ fontSize: "14rem", color: `${accent}07`, lineHeight: 1, letterSpacing: "-0.06em" }}>
        {String(svcIndex + 1).padStart(2, "0")}
      </div>

      {/* ── Left content panel ── */}
      <div className="relative z-10 flex flex-col justify-center pl-16 pr-8 py-12" style={{ width: "58%" }}>

        {/* Eyebrow */}
        <Eyebrow text={cfg.tag} color={accent} />

        {/* Category heading */}
        <div className="flex items-start gap-5 mb-8">
          <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl mt-1"
            style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}>
            {cfg.icon}
          </div>
          <h2 className="font-display font-black leading-[0.88]"
            style={{ fontSize: "3rem", color: t.TW }}>
            {svc.category.includes("&")
              ? svc.category.split("&").map((part, pi) => (
                  <span key={pi}>
                    {pi > 0 && <span style={{ color: accent }}>&amp; </span>}
                    {pi > 0 ? part.trim() : part}
                  </span>
                ))
              : <><span>{svc.category.split(" ").slice(0, -1).join(" ")} </span>
                  <span style={{ color: accent }}>{svc.category.split(" ").slice(-1)}</span></>
            }
          </h2>
        </div>

        {/* Divider */}
        <div className="mb-7 flex items-center gap-3">
          <div style={{ width: 36, height: 2, background: accent, borderRadius: 1 }} />
          <div style={{ width: 20, height: 2, background: t.D4, borderRadius: 1 }} />
        </div>

        {/* Two-column service list */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-0">
          {[col1, col2].map((col, ci) => (
            <ul key={ci} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {col.map((item, ii) => (
                <li key={item} className="flex items-start gap-3">
                  {/* Animated-feel numbered bullet */}
                  <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded"
                    style={{ background: `${accent}18`, marginTop: 1 }}>
                    <span className="font-display font-black"
                      style={{ fontSize: "9px", color: accent, lineHeight: 1 }}>
                      {String(ci * 4 + ii + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="font-body text-[11.5px] leading-snug" style={{ color: t.T1 }}>
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Left edge gradient bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${accent}, ${accent}44)` }} />

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${accent}, transparent 60%)` }} />

      <SlideNum n={n} />
    </div>
  );
}

export function Slide06ServicesICT()          { return <ServiceSlide svcIndex={0} n={6}  />; }
export function Slide07ServicesEngineering()  { return <ServiceSlide svcIndex={1} n={7}  />; }
export function Slide08ServicesTrading()      { return <ServiceSlide svcIndex={2} n={8}  />; }

// ─── SLIDE 09 · Core Values ───────────────────────────────────────────────────

export function Slide09Values() {
  const t = useTheme();
  const accents = [t.G, t.BL, t.G, t.BL, t.G, t.BL];

  return (
    <div style={{ ...SLIDE, background: t.D0 }}>

      {/* Subtle radial glow bottom-right */}
      <div className="absolute pointer-events-none"
        style={{
          right: -80, bottom: -80, width: 560, height: 560,
          background: `radial-gradient(ellipse at center, ${t.BL}18 0%, transparent 65%)`,
        }} />

      {/* Top + left chrome lines */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      {/* ── Single unified 4-column × 2-row grid.
            Col 0 = headline cell (spans both rows).
            Cols 1-3 × rows 0-1 = six value cards.          ── */}
      <div
        className="absolute inset-0"
        style={{
          paddingTop: 2, paddingLeft: 3,
          display: "grid",
          gridTemplateColumns: "280px 1fr 1fr 1fr",
          gridTemplateRows: "1fr 1fr",
        }}
      >
        {/* ── Headline cell — spans both rows ── */}
        <div
          className="flex flex-col justify-center pl-11 pr-6"
          style={{
            gridRow: "1 / 3",
            borderRight: `1px solid ${t.D3}`,
          }}
        >
          <Eyebrow text="What Drives Us" color={t.G} />
          <h2 className="font-display font-black leading-[0.85]"
            style={{ fontSize: "3rem", color: t.TW }}>
            Core<br /><span style={{ color: t.G }}>Values</span>
          </h2>
          <div className="flex items-center gap-2 mt-4 mb-4">
            <div style={{ width: 26, height: 3, background: t.G, borderRadius: 2 }} />
            <div style={{ width: 14, height: 3, background: t.BL, borderRadius: 2 }} />
          </div>
          <p className="font-body text-[10.5px] leading-[1.85]" style={{ color: t.T2 }}>
            Six principles guiding every project, partnership, and decision at NGT.
          </p>
        </div>

        {/* ── Six value cards ── */}
        {coreValues.items.map((item, i) => {
          const accent = accents[i];
          const col    = i % 3;           // 0,1,2  → grid cols 1,2,3
          const row    = Math.floor(i / 3); // 0,1
          return (
            <div key={item.number}
              className="relative flex flex-col overflow-hidden"
              style={{
                borderRight:  col < 2 ? `1px solid ${t.D3}` : "none",
                borderBottom: row < 1 ? `1px solid ${t.D3}` : "none",
              }}
            >
              {/* Accent top strip */}
              <div className="flex-shrink-0 w-full"
                style={{ height: 4, background: `linear-gradient(to right, ${accent}, ${accent}55)` }} />

              {/* Card body */}
              <div className="flex-1 flex flex-col justify-between px-6 pt-5 pb-6">

                {/* Hero number */}
                <p className="font-display font-black leading-none select-none"
                  style={{ fontSize: "5rem", color: accent, letterSpacing: "-0.04em", opacity: 0.9 }}>
                  {String(i + 1).padStart(2, "0")}
                </p>

                {/* Ghost watermark */}
                <p className="absolute -right-2 -top-1 font-display font-black pointer-events-none select-none leading-none"
                  style={{ fontSize: "8.5rem", color: `${accent}08`, letterSpacing: "-0.06em" }}>
                  {String(i + 1).padStart(2, "0")}
                </p>

                {/* Title + rule + body */}
                <div>
                  <p className="font-display font-black mb-2"
                    style={{ fontSize: "1.15rem", color: t.TW, lineHeight: 1.15 }}>
                    {item.title}
                  </p>
                  <div className="mb-2.5"
                    style={{ width: 24, height: 2, background: accent, borderRadius: 1 }} />
                  <p className="font-body leading-[1.7]"
                    style={{ fontSize: "10.5px", color: t.T2 }}>
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <SlideNum n={9} />
    </div>
  );
}

// ─── SLIDE 10 · Why NGT ───────────────────────────────────────────────────────

export function Slide10WhyNGT() {
  const t = useTheme();
  const accents = [t.G, t.BL, t.G, t.BL];

  return (
    <div style={{ ...SLIDE, background: t.D0 }}>

      {/* Subtle radial glow — mirrors Core Values */}
      <div className="absolute pointer-events-none"
        style={{
          right: -80, bottom: -80, width: 560, height: 560,
          background: `radial-gradient(ellipse at center, ${t.G}15 0%, transparent 65%)`,
        }} />

      {/* Top + left chrome lines */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      {/* ── Single CSS Grid: headline col + 2-col × 2-row card area ── */}
      <div
        className="absolute inset-0"
        style={{
          paddingTop: 2, paddingLeft: 3,
          display: "grid",
          gridTemplateColumns: "280px 1fr 1fr",
          gridTemplateRows: "1fr 1fr",
        }}
      >
        {/* Headline cell — spans both rows */}
        <div
          className="flex flex-col justify-center pl-11 pr-6"
          style={{ gridRow: "1 / 3", borderRight: `1px solid ${t.D3}` }}
        >
          <Eyebrow text="Why Choose Us" color={t.G} />
          <h2 className="font-display font-black leading-[0.85]"
            style={{ fontSize: "3rem", color: t.TW }}>
            Why<br />Choose<br /><span style={{ color: t.G }}>NGT?</span>
          </h2>
          <div className="flex items-center gap-2 mt-4 mb-4">
            <div style={{ width: 26, height: 3, background: t.G, borderRadius: 2 }} />
            <div style={{ width: 14, height: 3, background: t.BL, borderRadius: 2 }} />
          </div>
          <p className="font-body text-[10.5px] leading-[1.85]" style={{ color: t.T2 }}>
            One partner. Three capabilities. End-to-end delivery across technology, engineering, and procurement.
          </p>
        </div>

        {/* Four value cards in 2×2 */}
        {whyNGT.items.map((item, i) => {
          const accent = accents[i];
          const col    = i % 2;
          const row    = Math.floor(i / 2);
          return (
            <div key={item.title}
              className="relative flex flex-col overflow-hidden"
              style={{
                borderRight:  col < 1 ? `1px solid ${t.D3}` : "none",
                borderBottom: row < 1 ? `1px solid ${t.D3}` : "none",
              }}
            >
              {/* Accent top strip */}
              <div className="flex-shrink-0 w-full"
                style={{ height: 4, background: `linear-gradient(to right, ${accent}, ${accent}55)` }} />

              {/* Card body */}
              <div className="flex-1 flex flex-col justify-between px-8 pt-6 pb-7">

                {/* Hero number */}
                <p className="font-display font-black leading-none select-none"
                  style={{ fontSize: "5rem", color: accent, letterSpacing: "-0.04em", opacity: 0.9 }}>
                  {String(i + 1).padStart(2, "0")}
                </p>

                {/* Ghost watermark */}
                <p className="absolute -right-2 -top-1 font-display font-black pointer-events-none select-none leading-none"
                  style={{ fontSize: "8.5rem", color: `${accent}08`, letterSpacing: "-0.06em" }}>
                  {String(i + 1).padStart(2, "0")}
                </p>

                {/* Title + rule + body */}
                <div>
                  <p className="font-display font-black mb-2"
                    style={{ fontSize: "1.15rem", color: t.TW, lineHeight: 1.15 }}>
                    {item.title}
                  </p>
                  <div className="mb-3"
                    style={{ width: 24, height: 2, background: accent, borderRadius: 1 }} />
                  <p className="font-body leading-[1.7]"
                    style={{ fontSize: "11px", color: t.T2 }}>
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <SlideNum n={10} />
    </div>
  );
}

// ─── SLIDE 11–23 · Projects ───────────────────────────────────────────────────

export function Slide11Project1()  { return <ProjectSlide p={projects.items[0]}  n={11} />; }
export function Slide12Project2()  { return <ProjectSlide p={projects.items[1]}  n={12} />; }
export function Slide13Project3()  { return <ProjectSlide p={projects.items[2]}  n={13} />; }
export function Slide14Project4()  { return <ProjectSlide p={projects.items[3]}  n={14} />; }
export function Slide15Project5()  { return <ProjectSlide p={projects.items[4]}  n={15} />; }
export function Slide16Project6()  { return <ProjectSlide p={projects.items[5]}  n={16} />; }
export function Slide17Project7()  { return <ProjectSlide p={projects.items[6]}  n={17} />; }
export function Slide18Project8()  { return <ProjectSlide p={projects.items[7]}  n={18} />; }
export function Slide19Project9()  { return <ProjectSlide p={projects.items[8]}  n={19} />; }
export function Slide20Project10() { return <ProjectSlide p={projects.items[9]}  n={20} />; }
export function Slide21Project11() { return <ProjectSlide p={projects.items[10]} n={21} />; }
export function Slide22Project12() { return <ProjectSlide p={projects.items[11]} n={22} />; }

function ProjectSlide({ p, n }: { p: (typeof projects.items)[0]; n: number }) {
  const t = useTheme();
  const accent = (n - 11) % 2 === 0 ? RAW_G : RAW_BL;

  // Themed palette slots for this template (white surfaces in light mode,
  // navy surfaces in dark mode)
  const LW   = t.D1;
  const LF0  = t.D2;
  const LBD  = t.TW;
  const LBD2 = t.T2;
  const LBD3 = t.T3;
  const LD   = t.D3;
  // Accent used for text labels resolves through the theme so it stays
  // legible on both white and navy surfaces.
  const labelAccent = (n - 11) % 2 === 0 ? t.G : t.BL;

  const scopePoints = p.scope.split(";").map(s => s.trim()).filter(Boolean);

  return (
    <div style={{ ...SLIDE, background: LW }}>

      {/* ── Left: client branding panel (38%) ── */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center justify-center gap-6 px-10"
        style={{ width: "38%", borderRight: `1px solid ${LD}`, background: LF0 }}>

        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
        {/* Left edge */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: accent }} />
        {/* Bottom rule */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{ background: LD }} />

        {/* Ghost project number watermark */}
        <div className="absolute bottom-0 right-0 font-display font-black select-none pointer-events-none"
          style={{ fontSize: "11rem", color: `${accent}22`, letterSpacing: "-0.06em", lineHeight: 0.85 }}>
          {p.number}
        </div>

        {/* Ambient glow */}
        <div className="absolute pointer-events-none"
          style={{
            width: 260, height: 260,
            background: `radial-gradient(ellipse, ${accent}10 0%, transparent 70%)`,
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
          }} />

        {/* Eyebrow */}
        <div className="absolute top-7 left-10">
          <Eyebrow text="Selected Projects" color={accent} />
        </div>

        {/* Logo(s) */}
        {p.secondaryLogo ? (
          /* Two logos side by side */
          <div className="w-full flex gap-3">
            <div className="flex-1"
              style={{ height: 130, position: "relative" }}>
              <Image src={p.clientLogo} alt={p.client} fill className="object-contain" sizes="230px" />
            </div>
            <div className="flex-1"
              style={{ height: 130, position: "relative" }}>
              <Image src={p.secondaryLogo} alt={p.secondaryClient ?? ""} fill className="object-contain" sizes="230px" />
            </div>
          </div>
        ) : (
          /* Single logo */
          <div className="w-full"
            style={{ height: 160, position: "relative" }}>
            <Image src={p.clientLogo} alt={p.client} fill className="object-contain" sizes="460px" />
          </div>
        )}

        {/* Client name + meta */}
        <div className="flex flex-col items-center gap-3 w-full">
          <div className="flex items-center gap-2">
            <div style={{ width: 20, height: 2, background: accent, borderRadius: 1 }} />
            <div style={{ width: 10, height: 2, background: LD, borderRadius: 1 }} />
          </div>
          <p className="font-display font-black leading-tight text-center"
            style={{ fontSize: "1.1rem", color: LBD }}>
            {p.client}
          </p>
          <p className="font-body text-[8px] font-bold tracking-[0.24em] uppercase"
            style={{ color: LBD3 }}>
            {p.category} · {p.year}
          </p>
        </div>

        {/* Counter */}
        <div className="absolute bottom-6 right-7">
          <p className="font-display font-black leading-none"
            style={{ fontSize: "1rem", color: `${accent}50` }}>
            {String(n - 10).padStart(2, "0")}
            <span className="font-body text-[9px]" style={{ color: `${accent}30` }}>
              /{String(projects.items.length).padStart(2, "0")}
            </span>
          </p>
        </div>
      </div>

      {/* ── Right: content + image panel (62%) ── */}
      <div className="absolute right-0 top-0 bottom-0 flex overflow-hidden"
        style={{ width: "62%", background: LW }}>

        {/* Top rule */}
        <div className="absolute top-0 left-0 right-0 h-[2px] z-10"
          style={{ background: `linear-gradient(to right, ${accent}, transparent 60%)` }} />

        {/* ── Left half: text ── */}
        <div className="flex flex-col justify-center pl-10 pr-6 py-8 overflow-hidden"
          style={{ width: "52%", borderRight: `1px solid ${LD}` }}>

          <h2 className="font-display font-black leading-[0.9] mb-4"
            style={{ fontSize: "1.6rem", color: LBD }}>
            {p.title}
          </h2>

          <div className="flex items-center gap-2 mb-5">
            <div style={{ width: 24, height: 2, background: accent, borderRadius: 1 }} />
            <div style={{ width: 14, height: 2, background: LD, borderRadius: 1 }} />
          </div>

          <div className="mb-5">
            <p className="font-body text-[8px] font-bold tracking-[0.26em] uppercase mb-2.5"
              style={{ color: LBD3 }}>
              Scope of Work
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {scopePoints.map((point, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="flex-shrink-0 mt-[5px] w-[4px] h-[4px] rounded-full"
                    style={{ background: accent }} />
                  <p className="font-body text-[10px] leading-snug" style={{ color: LBD2 }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 p-4 rounded-xl"
            style={{ background: `${accent}0c`, border: `1px solid ${accent}22` }}>
            <div className="flex-shrink-0 mt-0.5 w-1 rounded-full self-stretch"
              style={{ background: accent }} />
            <div>
              <p className="font-body text-[8px] font-bold tracking-[0.26em] uppercase mb-1.5"
                style={{ color: labelAccent }}>
                Outcome
              </p>
              <p className="font-body text-[10.5px] leading-relaxed" style={{ color: LBD2 }}>
                {p.outcome}
              </p>
            </div>
          </div>
        </div>

        {/* ── Right half: framed image gallery ── */}
        <div className="relative flex-1 flex flex-col gap-2.5 p-3.5 overflow-hidden">

          {/* Ghost watermark behind everything */}
          <p className="absolute bottom-2 right-3 z-0 font-display font-black select-none pointer-events-none leading-none"
            style={{ fontSize: "7rem", color: `${accent}0e`, letterSpacing: "-0.06em" }}>
            {String(n - 10).padStart(2, "0")}
          </p>

          {/* ── HERO PANEL — top row ── */}
          <div className="relative rounded-xl overflow-hidden"
            style={{
              flex: "1 1 58%", minHeight: 0,
              boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
              border: `1px solid ${accent}44`,
            }}>
            <Image
              src={(p.images ?? [p.image])[0]}
              alt={`${p.title} — 1`}
              fill className="object-cover" sizes="380px"
            />
            {/* Dark scrim for label legibility */}
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.62) 0%, transparent 45%)" }} />
            {/* Accent hairline along top */}
            <div className="absolute top-0 left-0 right-0"
              style={{ height: 3, background: `linear-gradient(to right, ${accent} 0%, ${accent}00 80%)` }} />
            {/* Caption chip */}
            <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
              <div className="px-2 py-0.5 rounded font-display font-black text-[8px]"
                style={{ background: accent, color: "#ffffff", letterSpacing: "0.12em" }}>
                {String(n - 10).padStart(2, "0")}
              </div>
              <p className="font-body font-semibold text-[9px] text-white truncate"
                style={{ textShadow: "0 1px 6px rgba(0,0,0,0.7)" }}>
                {p.title}
              </p>
            </div>
          </div>

          {/* ── BOTTOM ROW — two equal panels ── */}
          <div className="flex gap-2.5" style={{ flex: "1 1 42%", minHeight: 0 }}>

            {/* Panel 2 */}
            <div className="relative flex-1 rounded-xl overflow-hidden"
              style={{
                boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
                border: `1px solid ${LD}`,
              }}>
              <Image
                src={(p.images ?? [p.image])[1]}
                alt={`${p.title} — 2`}
                fill className="object-cover" sizes="190px"
              />
              {/* Light bottom scrim */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 40%)" }} />
              {/* Accent corner tick — top-left */}
              <div className="absolute top-2 left-2"
                style={{ width: 14, height: 14, borderTop: `2.5px solid ${accent}`, borderLeft: `2.5px solid ${accent}`, borderRadius: "3px 0 0 0" }} />
              {/* View tag */}
              <p className="absolute bottom-2 left-2.5 font-body font-semibold text-[8px] uppercase tracking-[0.14em]"
                style={{ color: "#ffffff", textShadow: "0 1px 5px rgba(0,0,0,0.7)" }}>
                Field View
              </p>
            </div>

            {/* Panel 3 */}
            <div className="relative flex-1 rounded-xl overflow-hidden"
              style={{
                boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
                border: `1px solid ${LD}`,
              }}>
              <Image
                src={(p.images ?? [p.image])[2]}
                alt={`${p.title} — 3`}
                fill className="object-cover" sizes="190px"
              />
              {/* Light bottom scrim */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 40%)" }} />
              {/* Accent corner tick — top-right mirrored */}
              <div className="absolute top-2 right-2"
                style={{ width: 14, height: 14, borderTop: `2.5px solid ${accent}`, borderRight: `2.5px solid ${accent}`, borderRadius: "0 3px 0 0" }} />
              {/* View tag */}
              <p className="absolute bottom-2 right-2.5 font-body font-semibold text-[8px] uppercase tracking-[0.14em]"
                style={{ color: "#ffffff", textShadow: "0 1px 5px rgba(0,0,0,0.7)" }}>
                Detail View
              </p>
            </div>
          </div>

          {/* ── Category badge — floats over gallery bottom-right ── */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: `${accent}f0`,
              boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
            }}>
            <div className="w-1 h-1 rounded-full" style={{ background: "#fff" }} />
            <p className="font-body font-bold text-[8px] tracking-[0.2em] uppercase"
              style={{ color: "#ffffff" }}>
              {p.category}
            </p>
          </div>
        </div>
      </div>

      <SlideNum n={n} />
    </div>
  );
}

// ─── SLIDE 24–25 · Team ───────────────────────────────────────────────────────

export function Slide24Team1() {
  const t = useTheme();
  const [featured, ...rest] = team.members.slice(0, 6);

  return (
    <div style={{ ...SLIDE, background: t.D0 }}>

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />
      {/* Left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      {/* ── Layout: featured left + right panel ── */}
      <div className="absolute inset-0 flex pl-6 pr-7 py-6 gap-5">

        {/* ── FEATURED CARD ── */}
        <div className="relative flex-shrink-0 overflow-hidden rounded-2xl"
          style={{ width: 320, border: `1px solid ${t.G}35` }}>

          {/* Full-height photo — no opacity reduction */}
          <Image
            src={featured.photo}
            alt={featured.name}
            fill
            className="object-cover object-top"
            sizes="640px"
            quality={90}
          />

          {/* Only a bottom gradient — keep the face sharp */}
          <div className="absolute inset-0"
            style={{ background: `linear-gradient(to top, ${t.D0} 0%, ${t.D0}cc 14%, ${t.D0}55 30%, transparent 55%)` }} />

          {/* Top badge row */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <Eyebrow text="Our People" color={t.G} />
            <div className="px-2 py-1 rounded" style={{ background: `${t.D0}cc`, border: `1px solid ${t.D4}` }}>
              <p className="font-body text-[8px] tracking-[0.12em]" style={{ color: t.T3 }}>
                01 — 06 / {team.members.length}
              </p>
            </div>
          </div>

          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: t.G }} />

          {/* Name / role / bio — bottom overlay */}
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-8">
            <p className="font-display font-black leading-tight mb-1"
              style={{ fontSize: "1.45rem", color: t.TW }}>
              {featured.name}
            </p>
            <p className="font-body text-[9px] font-bold tracking-[0.2em] uppercase mb-3"
              style={{ color: t.G }}>
              {featured.role}
            </p>
            <div style={{ height: 1, background: `${t.G}30`, marginBottom: 10 }} />
            <p className="font-body text-[9px] leading-relaxed" style={{ color: t.T2 }}>
              {featured.bio}
            </p>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Heading */}
          <div className="flex-shrink-0">
            <h2 className="font-display font-black leading-none"
              style={{ fontSize: "2.5rem", color: t.TW }}>
              Meet Our <span style={{ color: t.G }}>Team</span>
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div style={{ width: 28, height: 2, background: t.G, borderRadius: 1 }} />
              <div style={{ width: 16, height: 2, background: t.BL, borderRadius: 1 }} />
            </div>
          </div>

          {/* 5 cards in 2-col grid — rows stretch to fill height, last card spans full width */}
          <div className="flex-1 grid grid-cols-2 grid-rows-3 gap-3">
            {rest.map((m, i) => {
              const ac = i % 2 === 0 ? t.BL : t.G;
              const isLast = i === rest.length - 1;
              return (
                <div key={m.name}
                  className="relative flex overflow-hidden rounded-xl"
                  style={{
                    background: t.D2,
                    border: `1px solid ${t.D4}`,
                    ...(isLast ? { gridColumn: "1 / -1" } : {}),
                  }}>

                  {/* Left accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px]" style={{ background: ac }} />

                  {/* Photo */}
                  <div className="relative flex-shrink-0 overflow-hidden"
                    style={{ width: isLast ? 170 : 140, marginLeft: 2 }}>
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      className="object-cover object-top"
                      sizes="340px"
                      quality={85}
                    />
                    <div className="absolute inset-0"
                      style={{ background: `linear-gradient(to right, transparent 85%, ${t.D2})` }} />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col justify-center pl-3 pr-3 py-3 flex-1 min-w-0">
                    <p className="font-display font-black text-[12px] leading-tight truncate"
                      style={{ color: t.TW }}>
                      {m.name}
                    </p>
                    <p className="font-body text-[8px] font-bold tracking-[0.15em] uppercase mt-1 mb-2 leading-tight"
                      style={{ color: ac }}>
                      {m.role}
                    </p>
                    <p className="font-body text-[8.5px] leading-relaxed" style={{ color: t.T2 }}>
                      {m.bio}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SlideNum n={24} />
    </div>
  );
}

export function Slide25Team2() {
  const t = useTheme();
  const batch = team.members.slice(6);  // Meron, Dabala, Abiyot

  return (
    <div style={{ ...SLIDE, background: t.D0 }}>

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />
      {/* Left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      <div className="absolute inset-0 flex flex-col pl-6 pr-7 py-6 gap-5">

        {/* Header — matches Slide 19 exactly */}
        <div className="flex-shrink-0">
          <h2 className="font-display font-black leading-none"
            style={{ fontSize: "2.5rem", color: t.TW }}>
            Meet Our <span style={{ color: t.G }}>Team</span>
          </h2>
          <div className="flex items-center gap-2 mt-2">
            <div style={{ width: 28, height: 2, background: t.G, borderRadius: 1 }} />
            <div style={{ width: 16, height: 2, background: t.BL, borderRadius: 1 }} />
          </div>
        </div>

        {/* Page counter */}
        <div className="absolute top-6 right-7">
          <p className="font-body text-[9px] tracking-[0.14em]" style={{ color: t.T3 }}>
            07 — {team.members.length} / {team.members.length}
          </p>
        </div>

        {/* 3 equal horizontal cards stacked — same card style as Slide 19 side cards */}
        <div className="flex-1 flex flex-col gap-3">
          {batch.map((m, i) => {
            const ac = [t.BL, t.G, t.BL][i];
            return (
              <div key={m.name}
                className="relative flex flex-1 overflow-hidden rounded-xl"
                style={{ background: t.D2, border: `1px solid ${t.D4}` }}>

                {/* Left accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px]" style={{ background: ac }} />

                {/* Photo */}
                <div className="relative flex-shrink-0 overflow-hidden"
                  style={{ width: 140, marginLeft: 2 }}>
                  <Image
                    src={m.photo}
                    alt={m.name}
                    fill
                    className="object-cover object-top"
                    sizes="280px"
                    quality={85}
                  />
                  <div className="absolute inset-0"
                    style={{ background: `linear-gradient(to right, transparent 85%, ${t.D2})` }} />
                </div>

                {/* Text */}
                <div className="flex flex-col justify-center pl-4 pr-4 py-4 flex-1 min-w-0">
                  <p className="font-display font-black text-[13px] leading-tight truncate"
                    style={{ color: t.TW }}>
                    {m.name}
                  </p>
                  <p className="font-body text-[8px] font-bold tracking-[0.15em] uppercase mt-1 mb-2 leading-tight"
                    style={{ color: ac }}>
                    {m.role}
                  </p>
                  <p className="font-body text-[9.5px] leading-relaxed" style={{ color: t.T2 }}>
                    {m.bio}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SlideNum n={25} />
    </div>
  );
}

// ─── SLIDE 26 · Clients ───────────────────────────────────────────────────────

export function Slide26Clients() {
  const t = useTheme();   // still needed for accent colours (G, BL)
  const sectors = ["Government", "Education", "Aviation", "Banking", "Energy", "Industry"];

  // Always light — client logos need a white background regardless of deck theme
  const LW   = "#ffffff";
  const LBD  = "#1a2340";
  const LBD2 = "#4a5568";
  const LBD3 = "#94a3b8";
  const LD   = "#e2e8f0";

  return (
    <div style={{ ...SLIDE, background: LW }}>

      {/* Subtle green glow top-right */}
      <div className="absolute pointer-events-none" style={{
        right: -40, top: -40, width: 400, height: 400,
        background: `radial-gradient(ellipse, ${t.G}18 0%, transparent 65%)`,
      }} />

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />
      {/* Left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />
      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />

      {/* ── Two-column layout ── */}
      <div className="absolute inset-0 flex pl-10 pr-10 py-9 gap-10">

        {/* LEFT — headline + sectors */}
        <div className="flex-shrink-0 flex flex-col justify-between"
          style={{ width: 220, borderRight: `1px solid #e2e8f0`, paddingRight: 32 }}>

          <div>
            <Eyebrow text="Trusted By" color={t.G} />
            <h2 className="font-display font-black leading-[0.88] mb-4"
              style={{ fontSize: "2.9rem", color: LBD }}>
              Our<br /><span style={{ color: t.G }}>Clients</span>
            </h2>
            <p className="font-body text-[10px] leading-relaxed" style={{ color: LBD2 }}>
              Institutions that trust NGT to design, build, and support their critical infrastructure.
            </p>
          </div>

          {/* Sector list */}
          <div className="flex flex-col gap-[9px]">
            <p className="font-body text-[8px] font-bold tracking-[0.24em] uppercase mb-1"
              style={{ color: LBD3 }}>Sectors</p>
            {sectors.map((s, i) => (
              <div key={s} className="flex items-center gap-2.5">
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: i % 2 === 0 ? t.G : t.BL, flexShrink: 0 }} />
                <p className="font-body text-[10.5px]" style={{ color: LBD2 }}>{s}</p>
              </div>
            ))}
          </div>

          {/* Client count */}
          <div>
            <p className="font-display font-black leading-none" style={{ fontSize: "2.4rem", color: GD }}>
              {clients.items.length}+
            </p>
            <p className="font-body text-[9px] tracking-[0.16em] uppercase mt-1.5" style={{ color: LBD3 }}>
              Enterprise Clients
            </p>
          </div>
        </div>

        {/* RIGHT — logo grid */}
        <div className="flex-1 grid grid-cols-5 grid-rows-3 gap-x-6 gap-y-5 content-center items-center justify-items-center">
          {clients.items.map((c) => (
            <div key={c.name}
              className="relative flex items-center justify-center"
              style={{
                height: 80, width: "100%", background: LW,
                borderRadius: 12,
              }}>
              <div className="relative w-full h-full">
                <Image
                  src={c.logo}
                  alt={c.name}
                  fill
                  className="object-contain object-center"
                  sizes="200px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <SlideNum n={26} />
    </div>
  );
}

// ─── SLIDE 27 · Technology Partners ──────────────────────────────────────────

export function Slide27Partners() {
  const t = useTheme();
  return (
    <div style={{ ...SLIDE, background: t.D1 }}>
      <DiagBg color={t.BL} opacity={0.07} />
      <DiagBg color={t.G} opacity={0.05} />

      {/* Top + left rules */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      <div className="absolute inset-0 flex pl-14 pr-12 py-10 gap-10">

        {/* ── Left rail — headline + framing ── */}
        <div className="flex-shrink-0 flex flex-col justify-between"
          style={{ width: 265, borderRight: `1px solid ${t.D3}`, paddingRight: 36 }}>

          <div>
            <Eyebrow text="Our Ecosystem" color={t.BL} />
            <h2 className="font-display font-black leading-[0.88]"
              style={{ fontSize: "2.7rem", color: t.TW }}>
              Technology<br /><span style={{ color: t.BL }}>Partners</span>
            </h2>
            <div className="flex items-center gap-2 mt-4 mb-6">
              <div style={{ width: 30, height: 2, background: t.G, borderRadius: 1 }} />
              <div style={{ width: 16, height: 2, background: t.BL, borderRadius: 1 }} />
            </div>
            <p className="font-body text-[10.5px] leading-relaxed" style={{ color: t.T2 }}>
              We build on tier-1 global platforms. Long-standing relationships with
              leading vendors keep every solution we deliver certified, supported,
              and built on genuine equipment.
            </p>
          </div>

          {/* Ecosystem stats */}
          <div className="flex flex-col gap-5">
            <div style={{ borderLeft: `3px solid ${t.G}`, paddingLeft: 12 }}>
              <p className="font-display font-black leading-none" style={{ fontSize: "2.2rem", color: t.G }}>
                {partners.items.length}
              </p>
              <p className="font-body text-[9px] font-bold tracking-[0.16em] uppercase mt-1" style={{ color: t.T2 }}>
                Technology Partners
              </p>
            </div>
            <div style={{ borderLeft: `3px solid ${t.BL}`, paddingLeft: 12 }}>
              <p className="font-display font-black leading-none" style={{ fontSize: "2.2rem", color: t.BL }}>
                Tier-1
              </p>
              <p className="font-body text-[9px] font-bold tracking-[0.16em] uppercase mt-1" style={{ color: t.T2 }}>
                Vendor Standards
              </p>
            </div>
          </div>
        </div>

        {/* ── Right — logo grid ── */}
        <div className="flex-1 flex flex-col justify-center gap-7">

          {/* Row 1 — 5 partners */}
          <div className="grid grid-cols-5 gap-x-8 gap-y-6">
            {partners.items.slice(0, 5).map((p, i) => (
              <PartnerCell key={p.name} name={p.name} logo={p.logo} accent={i % 2 === 0 ? t.G : t.BL} />
            ))}
          </div>

          {/* Hairline divider */}
          <div style={{ height: 1, background: `linear-gradient(to right, ${t.D4}, transparent 85%)` }} />

          {/* Row 2 — 5 partners */}
          <div className="grid grid-cols-5 gap-x-8 gap-y-6">
            {partners.items.slice(5).map((p, i) => (
              <PartnerCell key={p.name} name={p.name} logo={p.logo} accent={i % 2 === 0 ? t.BL : t.G} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL})` }} />

      <SlideNum n={27} />
    </div>
  );
}

// Single partner cell — white monochrome logo only, no card, no border, no label.
function PartnerCell({ name, logo, accent }: { name: string; logo: string; accent: string }) {
  const t = useTheme();
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-full" style={{ height: 58 }}>
        <Image src={logo} alt={name} fill className="object-contain" sizes="180px"
          style={{ filter: t.partnerFilter, opacity: 0.95 }} />
      </div>
      <div style={{ width: 14, height: 2, background: accent, borderRadius: 1, marginTop: 14 }} />
    </div>
  );
}

// ─── SLIDE 28 · Contact ───────────────────────────────────────────────────────

export function Slide28Contact() {
  const t = useTheme();
  const details = [
    { icon: <Phone     size={16} strokeWidth={1.5} />, label: "Phone",   value: company.phone,   accent: t.G  },
    { icon: <Mail      size={16} strokeWidth={1.5} />, label: "Email",   value: company.email,   accent: t.BL },
    { icon: <Globe     size={16} strokeWidth={1.5} />, label: "Website", value: company.website, accent: t.G  },
    { icon: <Building2 size={16} strokeWidth={1.5} />, label: "Address", value: company.address, accent: t.BL },
  ];

  return (
    <div style={{ ...SLIDE, background: t.D0, display: "flex" }}>

      {/* ── Right: full-bleed office photo (45%) ── */}
      <div className="absolute right-0 top-0 bottom-0" style={{ width: "45%" }}>
        <Image
          src="/Office.jpg"
          alt="NGT Office"
          fill
          className="object-cover"
          sizes="580px"
          quality={92}
        />
        {/* Left-edge diagonal fade into dark */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(100deg, ${t.D0} 0%, ${t.D0}b3 12%, transparent 40%)`,
        }} />
        {/* Top-to-bottom vignette */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to bottom, transparent 62%, ${t.D0}77 100%)`,
        }} />
        {/* Accent stripe along the right edge */}
        <div className="absolute top-0 right-0 bottom-0 w-[4px]"
          style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />
      </div>

      {/* ── Left: content panel (58%) ── */}
      <div className="relative z-10 flex flex-col justify-between pl-14 pr-8 py-12"
        style={{ width: "58%" }}>

        {/* Top: logo + company identity */}
        <div className="flex items-center gap-4">
          <div className="relative w-10 h-10 flex-shrink-0">
            <Image src={company.logo} alt="NGT" fill className="object-contain" sizes="40px" />
          </div>
          <div style={{ borderLeft: `1px solid ${t.D4}`, paddingLeft: 14 }}>
            <p className="font-display font-black text-[13px] leading-tight" style={{ color: t.TW }}>
              {company.name}
            </p>
            <p className="font-body text-[9px] tracking-[0.22em] uppercase mt-0.5" style={{ color: t.T2 }}>
              {company.tagline}
            </p>
          </div>
        </div>

        {/* Centre: headline + contact cards */}
        <div>
          <Eyebrow text="Get In Touch" color={t.G} />
          <h2 className="font-display font-black leading-[0.85] mb-2"
            style={{ fontSize: "3.6rem", color: t.TW }}>
            Let's Build<br />
            <span style={{ color: t.G }}>Something</span><br />
            Together.
          </h2>
          <p className="font-body text-[11px] leading-relaxed mb-8" style={{ color: t.T2, maxWidth: 400 }}>
            Reach out to discuss your next infrastructure, technology, or construction project.
            Our team is ready to respond.
          </p>

          {/* 2×2 contact cards */}
          <div className="grid grid-cols-2 gap-3" style={{ maxWidth: 560 }}>
            {details.map(d => (
              <div key={d.label}
                className="flex items-start gap-3 px-4 py-3 rounded-xl"
                style={{ background: t.D2, border: `1px solid ${t.D3}` }}>
                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg mt-0.5"
                  style={{ background: `${d.accent}20`, color: d.accent }}>
                  {d.icon}
                </div>
                <div className="min-w-0">
                  <p className="font-body text-[8px] font-bold tracking-[0.26em] uppercase mb-0.5"
                    style={{ color: t.T3 }}>
                    {d.label}
                  </p>
                  <p className="font-body text-[11px] font-semibold leading-snug break-words"
                    style={{ color: t.T1 }}>
                    {d.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: accent bar + website */}
        <div className="flex items-center gap-4">
          <div style={{ width: 36, height: 3, background: t.G, borderRadius: 2 }} />
          <div style={{ width: 20, height: 3, background: t.BL, borderRadius: 2 }} />
          <span className="font-body text-[10px] tracking-[0.14em]" style={{ color: t.T3, marginLeft: 4 }}>
            {company.website}
          </span>
        </div>
      </div>

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, ${t.G}, ${t.BL}, transparent 70%)` }} />
      {/* Left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${t.G}, ${t.BL})` }} />

      <SlideNum n={28} />
    </div>
  );
}

// ─── Slide registry ──────────────────────────────────────────────────────────

export const TOTAL = 27;

export const SLIDES = [
  { id: "cover",        label: "Cover",         Component: Slide01Cover },
  { id: "about",        label: "About",         Component: Slide02About },
  { id: "stats",        label: "Highlights",    Component: Slide03Stats },
  { id: "vision",       label: "Vision",        Component: Slide04Vision },
  { id: "capabilities", label: "Capabilities",  Component: Slide05Capabilities },
  { id: "svc-ict",      label: "ICT Services",  Component: Slide06ServicesICT },
  { id: "svc-eng",      label: "Engineering",   Component: Slide07ServicesEngineering },
  { id: "svc-trade",    label: "Trading",       Component: Slide08ServicesTrading },
  { id: "values",       label: "Values",        Component: Slide09Values },
  { id: "why",          label: "Why NGT",       Component: Slide10WhyNGT },
  { id: "project1",     label: "Project 01",    Component: Slide11Project1 },
  { id: "project2",     label: "Project 02",    Component: Slide12Project2 },
  { id: "project3",     label: "Project 03",    Component: Slide13Project3 },
  { id: "project4",     label: "Project 04",    Component: Slide14Project4 },
  { id: "project5",     label: "Project 05",    Component: Slide15Project5 },
  { id: "project6",     label: "Project 06",    Component: Slide16Project6 },
  { id: "project7",     label: "Project 07",    Component: Slide17Project7 },
  { id: "project8",     label: "Project 08",    Component: Slide18Project8 },
  { id: "project9",     label: "Project 09",    Component: Slide19Project9 },
  { id: "project10",    label: "Project 10",    Component: Slide20Project10 },
  { id: "project11",    label: "Project 11",    Component: Slide21Project11 },
  { id: "project12",    label: "Project 12",    Component: Slide22Project12 },
  { id: "team1",        label: "Team I",        Component: Slide24Team1 },
  { id: "team2",        label: "Team II",       Component: Slide25Team2 },
  { id: "clients",      label: "Clients",       Component: Slide26Clients },
  { id: "partners",     label: "Partners",      Component: Slide27Partners },
  { id: "contact",      label: "Contact",       Component: Slide28Contact },
];
