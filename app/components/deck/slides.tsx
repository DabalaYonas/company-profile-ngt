// ─── Slide deck — Ink & Light Edition ────────────────────────────────────────
// Design language: a deep green-ink side panel carrying brand lockup, eyebrow,
// oversized uppercase display headline with a green accent word, and a stat row;
// paired with a clean white content side built from soft cards with thin top
// accent rules, icon chips, and a dark closing strip (contact-slide pattern).
//
// Font conventions:
//   font-display (Montserrat) → section headlines, big numbers
//   font-body    (Inter)      → body copy, labels, captions
// Each component fills its parent 1280×720px canvas exactly.

import Image from "next/image";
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
const G   = "#a2ce39";   // NGT green (bright — fills, rules, ink-panel accents)
const GD  = "#7aaa1e";   // green dark (text-safe on light surfaces)
const BL  = "#5971c8";   // NGT blue (fills, rules)
const BLD = "#3d55b0";   // blue dark (text-safe on light surfaces)

// Ink panel palette
const INK  = "#14240c";  // deep green-ink panel
const IW   = "#f0f4e8";  // ink panel headline / strong text
const IS   = "#c4d4a8";  // ink panel body text
const IM   = "#9fb878";  // ink panel muted text

// Light palette
const L0   = "#ffffff";  // slide canvas
const SF   = "#f6f8fb";  // card surface
const BR   = "#e3e8f0";  // hairline border
const BR2  = "#c9d3e2";  // lifted border

// Light-side text
const TW   = "#101828";  // headline ink
const T1   = "#1f2937";  // near-black body
const T2   = "#51607a";  // secondary text
const T3   = "#8494ad";  // muted text

// Text-safe accent: brand green/blue are tuned for fills; use darker variants
// whenever the color is applied to text or icons on light surfaces.
const tx = (c: string) => (c === G ? GD : c === BL ? BLD : c);

// ─── Shared primitives ───────────────────────────────────────────────────────
const SLIDE: React.CSSProperties = {
  position: "relative", width: 1280, height: 720,
  overflow: "hidden", flexShrink: 0,
  background: L0,
  fontFamily: "var(--font-body)",
};

function SlideNum({ n, light = false }: { n: number; light?: boolean }) {
  const c  = light ? "rgba(255,255,255,0.4)"  : "rgba(16,24,40,0.35)";
  const c2 = light ? "rgba(255,255,255,0.25)" : "rgba(16,24,40,0.22)";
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

// Eyebrow used on ink panels — bright brand green reads well on the dark ink.
function Eyebrow({ text, color = G, onInk = true }: { text: string; color?: string; onInk?: boolean }) {
  const c = onInk ? color : tx(color);
  return (
    <div className="flex items-center gap-2 mb-4">
      <div style={{ width: 18, height: 2, background: c, borderRadius: 1, flexShrink: 0 }} />
      <p className="font-body text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: c }}>
        {text}
      </p>
    </div>
  );
}

// Kicker used on the light content side — dark green, tracked uppercase.
function Kicker({ text, color = GD }: { text: string; color?: string }) {
  return (
    <p className="font-body text-[9px] font-bold tracking-[0.3em] uppercase mb-2" style={{ color }}>
      {text}
    </p>
  );
}

// Accent dash row under headlines.
function DashRow({ a = G, b = BL, mt = 0, mb = 0 }: { a?: string; b?: string; mt?: number; mb?: number }) {
  return (
    <div className="flex items-center gap-2" style={{ marginTop: mt, marginBottom: mb }}>
      <div style={{ width: 36, height: 3, background: a, borderRadius: 2 }} />
      <div style={{ width: 20, height: 3, background: b, borderRadius: 2 }} />
    </div>
  );
}

// Thin gradient rule across the top of the light side.
function TopRule({ light = false }: { light?: boolean }) {
  return (
    <div className="absolute top-0 left-0 right-0 h-[3px] pointer-events-none"
      style={{ background: `linear-gradient(to right, ${G}, ${BL}, transparent 85%)`, opacity: light ? 0.9 : 1 }} />
  );
}

// Ghost radial glow used inside ink panels.
function InkGlow({ color = G }: { color?: string }) {
  return (
    <div className="absolute pointer-events-none select-none"
      style={{
        right: -80, bottom: -60, width: 420, height: 420,
        background: `radial-gradient(circle, ${color}16 0%, transparent 65%)`,
      }} />
  );
}

// Brand lockup — logo + name/tagline, colored for ink or light surfaces.
function BrandLockup({ onInk = true, size = 40 }: { onInk?: boolean; size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
        <Image src={company.logo} alt="NGT" fill loading="eager" className="object-contain" />
      </div>
      <div style={{
        borderLeft: `1px solid ${onInk ? "rgba(255,255,255,0.14)" : BR2}`,
        paddingLeft: 12,
      }}>
        <p className="font-body font-semibold text-[12px] leading-tight"
          style={{ color: onInk ? IW : TW }}>
          {company.name}
        </p>
        <p className="font-body text-[9px] tracking-[0.2em] mt-0.5 uppercase"
          style={{ color: onInk ? IM : T2 }}>
          {company.tagline}
        </p>
      </div>
    </div>
  );
}

// Stat figures row for ink panels.
function InkStats({ items, accents }: { items: { value: string; label: string }[]; accents?: string[] }) {
  return (
    <div className="flex gap-8">
      {items.map((s, i) => (
        <div key={s.label}>
          <p className="font-display font-black leading-none"
            style={{ fontSize: "1.6rem", color: accents?.[i] ?? (i % 2 === 0 ? G : "#ffffff") }}>
            {s.value}
          </p>
          <p className="font-body text-[8px] tracking-[0.14em] uppercase mt-1.5" style={{ color: IM }}>
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── SLIDE 01 · Cover ────────────────────────────────────────────────────────

export function Slide01Cover() {
  return (
    <div style={{ ...SLIDE, background: INK, display: "flex" }}>

      {/* Full-bleed photo right half behind ink washes */}
      <div className="absolute right-0 top-0 bottom-0" style={{ width: "52%" }}>
        <Image src="/projects/networking.jpg" alt="" fill loading="eager"
          className="object-cover" sizes="52vw" style={{ opacity: 0.38 }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(105deg, ${INK} 0%, ${INK}e6 30%, ${INK}55 65%, ${INK}22 100%)`,
        }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${INK}f0 0%, transparent 45%)`,
        }} />
      </div>

      {/* Green vertical stripe at the split */}
      <div className="absolute pointer-events-none" style={{
        left: "47%", top: 0, bottom: 0, width: 4,
        background: `linear-gradient(to bottom, transparent, ${G}, transparent)`,
        opacity: 0.7,
      }} />

      <InkGlow />

      {/* Left content */}
      <div className="relative z-10 flex flex-col justify-between pl-16 pr-10 py-12" style={{ width: "56%" }}>

        <BrandLockup onInk />

        <div>
          <Eyebrow text="Company Profile" />
          <h1 className="font-display font-black uppercase leading-[0.85] tracking-[-0.03em]"
            style={{ fontSize: "6rem", color: "#ffffff" }}>
            NEXT<br />
            <span style={{ color: G }}>GENERAL</span><br />
            TRADING
          </h1>
          <DashRow mt={22} />
        </div>

        <InkStats items={stats} />
      </div>

      {/* Bottom edge line */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px]"
        style={{ background: `linear-gradient(to right, ${G}, ${BL}, transparent)` }} />

      <SlideNum n={1} light />
    </div>
  );
}

// ─── SLIDE 02 · About ────────────────────────────────────────────────────────

export function Slide02About() {
  const pillars = [
    { label: "Technology",  icon: <Monitor      size={16} strokeWidth={1.8} />, accent: GD },
    { label: "Engineering", icon: <HardHat      size={16} strokeWidth={1.8} />, accent: BLD },
    { label: "Procurement", icon: <ShoppingCart size={16} strokeWidth={1.8} />, accent: GD },
  ];

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel with office photo wash ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "42%", background: INK }}>

        <Image src="/Office.jpg" alt="NGT Office" fill loading="eager"
          className="object-cover" sizes="540px" quality={90} style={{ opacity: 0.28 }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${INK} 0%, ${INK}d9 45%, ${INK}99 100%)`,
        }} />
        <InkGlow />

        {/* Top block */}
        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Who We Are" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3.2rem", color: "#ffffff" }}>
            About<br />Our <span style={{ color: G }}>Company</span>
          </h2>
          <DashRow />
        </div>

        {/* Bottom stat block */}
        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: narrative + pillar cards ── */}
      <div className="flex-1 flex flex-col justify-center pl-12 pr-12 py-12 gap-8">

        <div>
          <Kicker text="Integrated Delivery Model" />
          <h3 className="font-display font-black leading-none" style={{ fontSize: "1.9rem", color: TW }}>
            One Partner, Three Disciplines
          </h3>
        </div>

        {/* Body paragraphs */}
        <div className="flex flex-col gap-4">
          {about.body.map((para, i) => (
            <div key={i} className="relative p-5 rounded-xl"
              style={{ background: SF, border: `1px solid ${BR}` }}>
              <div className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: i % 2 === 0 ? GD : BLD }} />
              <p className="font-body text-[11px] leading-[1.8]" style={{ color: T2 }}>
                {para}
              </p>
            </div>
          ))}
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-3 gap-4">
          {pillars.map(({ label, icon, accent }) => (
            <div key={label} className="relative flex flex-col items-start gap-3 p-5 rounded-xl overflow-hidden"
              style={{ background: SF, border: `1px solid ${BR}` }}>
              <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
              <div className="w-10 h-10 flex items-center justify-center rounded-lg"
                style={{ background: `${accent}14`, color: accent }}>
                {icon}
              </div>
              <p className="font-body text-[10px] font-bold tracking-[0.18em] uppercase" style={{ color: accent }}>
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
  const highlights = [
    "Full-cycle delivery — design, build, commission, support",
    "Huawei Gold Partner for enterprise infrastructure",
    "Active across government, education, aviation & hospitality",
  ];
  const tiles = [
    { photo: "/projects/egp-project.jpg",          accent: G },
    { photo: "/projects/university-network.jpg",    accent: BL },
    { photo: "/projects/loft-hotel.jpg",            accent: G },
    { photo: "/projects/yabelo-airport-runway.jpg",  accent: BL },
  ];

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "38%", background: INK }}>
        <InkGlow />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="By The Numbers" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3.2rem", color: "#ffffff" }}>
            Delivering<br /><span style={{ color: G }}>Results</span>
          </h2>
          <DashRow />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {highlights.map(h => (
              <div key={h} className="flex items-start gap-3">
                <ArrowRight size={12} style={{ color: G, flexShrink: 0, marginTop: 3 }} />
                <p className="font-body text-[10.5px] leading-snug" style={{ color: IS }}>{h}</p>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: 2×2 stat tiles ── */}
      <div className="flex-1 grid grid-cols-2 gap-4 p-10">

        {stats.map((s, i) => {
          const { photo, accent } = tiles[i];
          return (
            <div key={s.label}
              className="relative flex flex-col justify-end overflow-hidden rounded-xl"
              style={{ background: SF, border: `1px solid ${BR}` }}>

              {/* Background photo */}
              <Image src={photo} alt="" fill loading="eager" className="object-cover"
                sizes="220px" style={{ opacity: 0.16 }} />
              <div className="absolute inset-0" style={{
                background: `linear-gradient(to top, #ffffff 12%, #ffffffcc 55%, #ffffff66 100%)`,
              }} />

              {/* Accent top rule */}
              <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: accent }} />

              {/* Ghost value watermark */}
              <p className="absolute top-2 right-3 font-display font-black select-none leading-none pointer-events-none"
                style={{ fontSize: 64, color: `${accent}18`, letterSpacing: "-0.05em", lineHeight: 1 }}>
                {s.value}
              </p>

              <div className="relative z-10 p-6">
                <p className="font-display font-black leading-none mb-2"
                  style={{ fontSize: "2.6rem", color: tx(accent) }}>
                  {s.value}
                </p>
                <p className="font-body text-[10px] font-semibold tracking-[0.18em] uppercase" style={{ color: T2 }}>
                  {s.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <SlideNum n={3} />
    </div>
  );
}

// ─── SLIDE 04 · Vision / Mission / Values ────────────────────────────────────

export function Slide04Vision() {
  const accents = [GD, BLD, GD];
  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "38%", background: INK }}>

        <Image src="/projects/nile-view.jfif" alt="" fill loading="eager"
          className="object-cover" sizes="490px" style={{ opacity: 0.22 }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${INK} 0%, ${INK}d9 50%, ${INK}99 100%)`,
        }} />
        <InkGlow />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Strategic Direction" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3rem", color: "#ffffff" }}>
            Vision,<br />Mission<br /><span style={{ color: G }}>&amp; Values</span>
          </h2>
          <DashRow />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            The strategic frame behind every project we take on.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: stacked definition cards ── */}
      <div className="flex-1 flex flex-col justify-center pl-12 pr-12 py-12 gap-5">

        {vision.items.map((item, i) => (
          <div key={item.number}
            className="relative flex items-start gap-6 p-6 rounded-xl"
            style={{ background: SF, border: `1px solid ${BR}` }}>

            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accents[i] }} />

            {/* Number tile */}
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg font-display font-black text-[13px]"
              style={{ background: accents[i], color: "#ffffff" }}>
              {item.number}
            </div>

            <div className="flex flex-col gap-2 min-w-0">
              <p className="font-body font-bold text-[10px] tracking-[0.22em] uppercase" style={{ color: accents[i] }}>
                {item.title}
              </p>
              <p className="font-body text-[11.5px] leading-relaxed" style={{ color: T2 }}>
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <SlideNum n={4} />
    </div>
  );
}

// ─── SLIDE 05 · Corporate Capabilities ───────────────────────────────────────

export function Slide05Capabilities() {
  const accents = [GD, BLD, GD];
  const icons = [
    <Monitor      size={22} strokeWidth={1.6} />,
    <HardHat      size={22} strokeWidth={1.6} />,
    <ShoppingCart size={22} strokeWidth={1.6} />,
  ];

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex", flexDirection: "column" }}>

      {/* ── Header band (ink) ── */}
      <div className="relative flex-shrink-0 flex items-end justify-between pl-16 pr-14 pb-6 pt-10 overflow-hidden"
        style={{ background: INK, height: 190 }}>
        <InkGlow />
        <div className="relative z-10 flex flex-col gap-4">
          <BrandLockup onInk />
          <Eyebrow text="What We Do" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "2.6rem", color: "#ffffff" }}>
            Corporate <span style={{ color: G }}>Capabilities</span>
          </h2>
        </div>
        <p className="relative z-10 font-body text-[10px] pb-2 max-w-xs text-right leading-relaxed" style={{ color: IM }}>
          Three integrated practice areas — one seamless partner.
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Three capability cards ── */}
      <div className="flex-1 flex gap-5 pl-14 pr-14 pt-7 pb-8">

        {capabilities.items.map((item, i) => (
          <div key={item.number}
            className="relative flex-1 flex flex-col overflow-hidden rounded-xl"
            style={{ background: SF, border: `1px solid ${BR}` }}>

            {/* Photo header zone */}
            <div className="relative" style={{ height: 148 }}>
              <Image src={item.image} alt={item.title} fill loading="eager"
                className="object-cover" sizes="380px" style={{ opacity: 0.55 }} />
              <div className="absolute inset-0" style={{
                background: `linear-gradient(to top, ${SF} 6%, ${SF}aa 60%, transparent 100%)`,
              }} />
              <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: accents[i] }} />
              {/* Ghost number */}
              <p className="absolute top-2 right-4 font-display font-black select-none leading-none pointer-events-none"
                style={{ fontSize: 64, color: `${accents[i]}20`, letterSpacing: "-0.04em", lineHeight: 1 }}>
                {item.number}
              </p>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col gap-3 p-6 pt-2">
              <div className="w-11 h-11 flex items-center justify-center rounded-lg"
                style={{ background: `${accents[i]}16`, color: accents[i] }}>
                {icons[i]}
              </div>
              <p className="font-body font-bold text-[10.5px] tracking-[0.2em] uppercase leading-snug" style={{ color: accents[i] }}>
                {item.title}
              </p>
              <p className="font-body text-[11px] leading-relaxed" style={{ color: T2 }}>
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <SlideNum n={5} />
    </div>
  );
}

// ─── SLIDE 06–08 · Services (one slide per category) ────────────────────────

const SVC_CONFIG = {
  "ICT Solutions": {
    icon:   <Monitor      size={26} strokeWidth={1.4} />,
    photo:  "/projects/networking.jpg",
    accent: GD,
    tag:    "Service Area 01 / 03",
  },
  "Engineering & Construction": {
    icon:   <HardHat      size={26} strokeWidth={1.4} />,
    photo:  "/projects/construction-office.jpg",
    accent: BLD,
    tag:    "Service Area 02 / 03",
  },
  "Trading & Procurement": {
    icon:   <ShoppingCart size={26} strokeWidth={1.4} />,
    photo:  "/products/server-hardware.jpg",
    accent: GD,
    tag:    "Service Area 03 / 03",
  },
} as const;

function ServiceSlide({ svcIndex, n }: { svcIndex: number; n: number }) {
  const svc    = services.items[svcIndex];
  const cfg    = SVC_CONFIG[svc.category as keyof typeof SVC_CONFIG];
  const accent = cfg.accent;

  const col1 = svc.list.slice(0, 4);
  const col2 = svc.list.slice(4);

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel with service photo wash ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "40%", background: INK }}>

        <Image src={cfg.photo} alt={svc.category} fill loading="eager"
          className="object-cover" sizes="512px" style={{ opacity: 0.30 }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${INK} 0%, ${INK}cc 50%, ${INK}88 100%)`,
        }} />
        <InkGlow />

        {/* Ghost category number */}
        <div className="absolute right-6 top-4 font-display font-black pointer-events-none select-none"
          style={{ fontSize: "9rem", color: "rgba(255,255,255,0.06)", lineHeight: 1, letterSpacing: "-0.06em" }}>
          {String(svcIndex + 1).padStart(2, "0")}
        </div>

        {/* Top block */}
        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text={cfg.tag} />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "2.5rem", color: "#ffffff" }}>
            {svc.category.split(" ").slice(0, -1).join(" ")}<br />
            <span style={{ color: G }}>{svc.category.split(" ").slice(-1)}</span>
          </h2>
          <DashRow a={G} b="#ffffff" />
        </div>

        {/* Bottom block */}
        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <div className="w-14 h-14 flex items-center justify-center rounded-xl"
            style={{ background: "rgba(255,255,255,0.08)", color: G, border: "1px solid rgba(255,255,255,0.12)" }}>
            {cfg.icon}
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: numbered service list cards ── */}
      <div className="flex-1 flex flex-col justify-center pl-12 pr-12 py-12 gap-7">

        <div>
          <Kicker text={cfg.tag} color={accent} />
          <h3 className="font-display font-black leading-none" style={{ fontSize: "1.9rem", color: TW }}>
            {svc.category}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[col1, col2].map((col, ci) => (
            <div key={ci} className="flex flex-col gap-4">
              {col.map((item, ii) => (
                <div key={item}
                  className="relative flex items-center gap-4 p-4 rounded-xl"
                  style={{ background: SF, border: `1px solid ${BR}` }}>
                  <div className="absolute top-0 left-0 bottom-0 w-[3px] rounded-l-xl"
                    style={{ background: accent }} />
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg"
                    style={{ background: `${accent}14` }}>
                    <span className="font-display font-black" style={{ fontSize: "10px", color: accent, lineHeight: 1 }}>
                      {String(ci * 4 + ii + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="font-body text-[11.5px] leading-snug" style={{ color: T1 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Closing strip */}
        <div className="flex items-center justify-between px-5 py-4 rounded-xl" style={{ background: INK }}>
          <div className="flex items-center gap-3">
            <ArrowRight size={15} strokeWidth={2} style={{ color: G }} />
            <p className="font-body text-[10.5px] font-semibold" style={{ color: IW }}>
              Eight service lines under one accountable contract.
            </p>
          </div>
          <p className="font-body text-[10px] font-bold tracking-[0.1em]" style={{ color: IM }}>
            {String(svcIndex + 1).padStart(2, "0")} / 03
          </p>
        </div>
      </div>

      <SlideNum n={n} />
    </div>
  );
}

export function Slide06ServicesICT()          { return <ServiceSlide svcIndex={0} n={6}  />; }
export function Slide07ServicesEngineering()  { return <ServiceSlide svcIndex={1} n={7}  />; }
export function Slide08ServicesTrading()      { return <ServiceSlide svcIndex={2} n={8}  />; }

// ─── SLIDE 09 · Core Values ─────────────────────────────────────────────────

export function Slide09Values() {
  const palette = [GD, BLD, GD, BLD, GD, BLD];
  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "36%", background: INK }}>
        <InkGlow />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="What Drives Us" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3rem", color: "#ffffff" }}>
            Our<br />Core<br /><span style={{ color: G }}>Values</span>
          </h2>
          <DashRow />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            Six principles that shape how we work and serve.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: 3×2 value tiles ── */}
      <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-4 p-10">
        {coreValues.items.map((item, i) => (
          <div key={item.number}
            className="relative flex flex-col justify-end p-5 overflow-hidden rounded-xl"
            style={{ background: SF, border: `1px solid ${BR}` }}>

            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: palette[i] }} />
            <div className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-full"
              style={{ background: `${palette[i]}0d` }} />

            <p className="absolute top-2 right-3 font-display font-black select-none leading-none pointer-events-none"
              style={{ fontSize: 50, color: `${palette[i]}18`, letterSpacing: "-0.05em" }}>
              {item.number}
            </p>

            <p className="font-display font-black text-[13px] mb-1.5" style={{ color: TW }}>
              {item.title}
            </p>
            <p className="font-body text-[10px] leading-relaxed" style={{ color: T2 }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <SlideNum n={9} />
    </div>
  );
}

// ─── SLIDE 10 · Why NGT ─────────────────────────────────────────────────────

const WHY_ICONS: Record<string, React.ReactNode> = {
  link:  <Link2      size={20} strokeWidth={1.6} />,
  users: <Users      size={20} strokeWidth={1.6} />,
  badge: <BadgeCheck size={20} strokeWidth={1.6} />,
  map:   <MapPin     size={20} strokeWidth={1.6} />,
};

export function Slide10WhyNGT() {
  const accents = [GD, BLD, GD, BLD];
  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "36%", background: INK }}>
        <InkGlow />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Why Choose Us" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3rem", color: "#ffffff" }}>
            Why<br />Choose<br /><span style={{ color: G }}>NGT?</span>
          </h2>
          <DashRow />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            One partner. Three capabilities. End-to-end delivery.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: 2×2 cards ── */}
      <div className="flex-1 flex flex-col justify-center pl-12 pr-12 py-12 gap-7">

        <div>
          <Kicker text="Our Advantages" />
          <h3 className="font-display font-black leading-none" style={{ fontSize: "1.9rem", color: TW }}>
            Built For Accountability
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {whyNGT.items.map((item, i) => (
            <div key={item.title}
              className="relative flex flex-col gap-3 p-6 overflow-hidden rounded-xl"
              style={{ background: SF, border: `1px solid ${BR}` }}>

              <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accents[i] }} />
              <div className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-full"
                style={{ background: `${accents[i]}0d` }} />

              <div className="w-10 h-10 flex items-center justify-center rounded-lg"
                style={{ background: `${accents[i]}14`, color: accents[i] }}>
                {WHY_ICONS[item.icon]}
              </div>
              <h3 className="font-display font-black text-[13px]" style={{ color: TW }}>
                {item.title}
              </h3>
              <p className="font-body text-[10.5px] leading-relaxed" style={{ color: T2 }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <SlideNum n={10} />
    </div>
  );
}

// ─── SLIDE 11–23 · Projects ─────────────────────────────────────────────────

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
export function Slide23Project13() { return <ProjectSlide p={projects.items[12]} n={23} />; }

function ProjectSlide({ p, n }: { p: (typeof projects.items)[0]; n: number }) {
  const accent = (n - 11) % 2 === 0 ? GD : BLD;

  const scopePoints = p.scope.split(";").map(s => s.trim()).filter(Boolean);

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel with client branding ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "40%", background: INK }}>
        <InkGlow color={BL} />

        {/* Ghost project number watermark */}
        <div className="absolute bottom-0 right-0 font-display font-black select-none pointer-events-none"
          style={{ fontSize: "10rem", color: "rgba(255,255,255,0.05)", letterSpacing: "-0.06em", lineHeight: 0.85 }}>
          {p.number}
        </div>

        {/* Top block */}
        <div className="relative z-10 flex flex-col gap-5 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Selected Projects" />
          <h2 className="font-display font-black uppercase leading-[0.95] tracking-[-0.01em]"
            style={{ fontSize: "1.5rem", color: "#ffffff" }}>
            {p.title}
          </h2>
          <DashRow />
        </div>

        {/* Bottom block: client identity */}
        <div className="relative z-10 flex flex-col items-start gap-4 pl-12 pr-10 pb-12">
          <div className="relative w-full rounded-xl overflow-hidden"
            style={{ background: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", height: 130, padding: 14 }}>
            <Image src={p.clientLogo} alt={p.client} fill loading="eager"
              className="object-contain" sizes="460px" />
          </div>
          <p className="font-display font-black leading-tight" style={{ fontSize: "1.05rem", color: IW }}>
            {p.client}
          </p>
          <p className="font-body text-[8px] font-bold tracking-[0.24em] uppercase" style={{ color: IM }}>
            {p.category} · {p.year}
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)", width: "100%" }} />
          <p className="font-display font-black leading-none"
            style={{ fontSize: "1rem", color: "rgba(255,255,255,0.45)" }}>
            {String(n - 10).padStart(2, "0")}
            <span className="font-body text-[9px]" style={{ color: "rgba(255,255,255,0.25)" }}>
              /{String(projects.items.length).padStart(2, "0")}
            </span>
          </p>
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: project detail cards ── */}
      <div className="flex-1 flex flex-col justify-center pl-12 pr-12 py-10 gap-6">

        {/* Scope card */}
        <div className="relative p-6 rounded-xl" style={{ background: SF, border: `1px solid ${BR}` }}>
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
          <p className="font-body text-[8px] font-bold tracking-[0.26em] uppercase mb-3" style={{ color: accent }}>
            Scope of Work
          </p>
          <div className="flex flex-col gap-2.5">
            {scopePoints.map((point, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="flex-shrink-0 mt-[6px] w-[4px] h-[4px] rounded-full" style={{ background: accent }} />
                <p className="font-body text-[11px] leading-snug" style={{ color: T2 }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Outcome card */}
        <div className="relative p-6 rounded-xl" style={{ background: SF, border: `1px solid ${BR}` }}>
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
          <p className="font-body text-[8px] font-bold tracking-[0.26em] uppercase mb-2" style={{ color: accent }}>
            Outcome
          </p>
          <p className="font-body text-[11.5px] leading-relaxed" style={{ color: T2 }}>
            {p.outcome}
          </p>
        </div>

        {/* Meta strip */}
        <div className="flex items-center justify-between px-5 py-4 rounded-xl" style={{ background: INK }}>
          <div className="flex items-center gap-3">
            <ArrowRight size={15} strokeWidth={2} style={{ color: G }} />
            <p className="font-body text-[10.5px] font-semibold" style={{ color: IW }}>
              {p.category} · {p.year}
            </p>
          </div>
          <p className="font-body text-[10px] font-bold tracking-[0.1em]" style={{ color: IM }}>
            Project {String(n - 10).padStart(2, "0")} of {String(projects.items.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <SlideNum n={n} />
    </div>
  );
}

// ─── SLIDE 24–25 · Team ─────────────────────────────────────────────────────

function TeamMemberCard({ m, accent, wide = false }: { m: (typeof team.members)[0]; accent: string; wide?: boolean }) {
  return (
    <div className="relative flex flex-1 overflow-hidden rounded-xl"
      style={{ background: SF, border: `1px solid ${BR}` }}>

      <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: accent }} />

      {/* Photo */}
      <div className="relative flex-shrink-0 overflow-hidden"
        style={{ width: wide ? 170 : 130, marginLeft: 3 }}>
        <Image src={m.photo} alt={m.name} fill loading="eager"
          className="object-cover object-top" sizes="340px" quality={85} />
        <div className="absolute inset-0"
          style={{ background: `linear-gradient(to right, transparent 78%, ${SF})` }} />
      </div>

      {/* Text */}
      <div className="flex flex-col justify-center pl-4 pr-4 py-3 flex-1 min-w-0">
        <p className="font-display font-black text-[12.5px] leading-tight truncate" style={{ color: TW }}>
          {m.name}
        </p>
        <p className="font-body text-[8px] font-bold tracking-[0.15em] uppercase mt-1 mb-2 leading-tight"
          style={{ color: accent }}>
          {m.role}
        </p>
        <p className="font-body text-[9.5px] leading-relaxed line-clamp-3" style={{ color: T2 }}>
          {m.bio}
        </p>
      </div>
    </div>
  );
}

export function Slide24Team1() {
  const [featured, ...rest] = team.members.slice(0, 6);
  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel with featured member ── */}
      <div className="relative flex-shrink-0 overflow-hidden" style={{ width: "38%", background: INK }}>
        <Image src={featured.photo} alt={featured.name} fill loading="eager"
          className="object-cover object-top" sizes="486px" quality={90} style={{ opacity: 0.5 }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, ${INK}f2 0%, ${INK}99 40%, ${INK}66 100%)`,
        }} />
        <InkGlow />

        {/* Overlay identity */}
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
        <div className="absolute top-10 left-10 right-10">
          <BrandLockup onInk />
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-10 pb-10 pt-16">
          <Eyebrow text="Our People" />
          <p className="font-display font-black leading-tight mb-1" style={{ fontSize: "1.6rem", color: "#ffffff" }}>
            {featured.name}
          </p>
          <p className="font-body text-[9px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: G }}>
            {featured.role}
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)", marginBottom: 10 }} />
          <p className="font-body text-[9.5px] leading-relaxed line-clamp-3" style={{ color: IS }}>
            {featured.bio}
          </p>
        </div>
      </div>

      {/* ── Right: member cards ── */}
      <div className="flex-1 flex flex-col pl-10 pr-10 py-10 gap-6">

        <div className="flex items-end justify-between flex-shrink-0">
          <div>
            <Kicker text="Our People" />
            <h2 className="font-display font-black leading-none" style={{ fontSize: "2.2rem", color: TW }}>
              Meet Our <span style={{ color: GD }}>Team</span>
            </h2>
          </div>
          <p className="font-body text-[9px] tracking-[0.14em] pb-1" style={{ color: T3 }}>
            01 — 06 / {team.members.length}
          </p>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          {rest.map((m, i) => (
            <TeamMemberCard key={m.name} m={m} accent={i % 2 === 0 ? BLD : GD} wide={i === rest.length - 1} />
          ))}
        </div>
      </div>

      <SlideNum n={24} />
    </div>
  );
}

export function Slide25Team2() {
  const batch = team.members.slice(6);
  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "36%", background: INK }}>
        <InkGlow />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Our People" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "2.8rem", color: "#ffffff" }}>
            Meet<br />Our<br /><span style={{ color: G }}>Team</span>
          </h2>
          <DashRow />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            Multidisciplinary engineers, managers, and specialists behind every delivery.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <p className="font-body text-[9px] tracking-[0.14em]" style={{ color: IM }}>
            07 — {team.members.length} / {team.members.length}
          </p>
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: remaining member cards ── */}
      <div className="flex-1 flex flex-col pl-12 pr-12 py-12 gap-5">
        {batch.map((m, i) => (
          <TeamMemberCard key={m.name} m={m} accent={[BLD, GD, BLD][i]} />
        ))}
      </div>

      <SlideNum n={25} />
    </div>
  );
}

// ─── SLIDE 26 · Clients ─────────────────────────────────────────────────────

export function Slide26Clients() {
  const sectors = ["Government", "Education", "Aviation", "Banking", "Energy", "Industry"];

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "38%", background: INK }}>
        <InkGlow />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Trusted By" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3rem", color: "#ffffff" }}>
            Our<br /><span style={{ color: G }}>Clients</span>
          </h2>
          <DashRow />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            Institutions that trust NGT to design, build, and support their critical infrastructure.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={[{ value: `${clients.items.length}+`, label: "Enterprise Clients" }]} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: sector chips + logo grid ── */}
      <div className="flex-1 flex flex-col pl-12 pr-12 py-10 gap-6">

        {/* Header row */}
        <div className="flex items-end justify-between flex-shrink-0">
          <div>
            <Kicker text="Sector Coverage" />
            <h3 className="font-display font-black leading-none" style={{ fontSize: "1.8rem", color: TW }}>
              Where We Deliver
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 justify-end max-w-[420px]">
            {sectors.map((s, i) => (
              <div key={s} className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: SF, border: `1px solid ${BR}` }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: i % 2 === 0 ? GD : BLD, flexShrink: 0 }} />
                <p className="font-body text-[9.5px] font-semibold" style={{ color: T2 }}>{s}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Logo grid card */}
        <div className="relative flex-1 p-8 rounded-xl" style={{ background: SF, border: `1px solid ${BR}` }}>
          <div className="absolute top-0 left-0 right-0 h-[2px]"
            style={{ background: `linear-gradient(to right, ${GD}, ${BLD})` }} />
          <div className="grid grid-cols-5 grid-rows-3 gap-x-6 gap-y-4 content-center items-center justify-items-center h-full">
            {clients.items.map((c) => (
              <div key={c.name} className="relative w-full flex items-center justify-center" style={{ height: 72 }}>
                <Image src={c.logo} alt={c.name} fill loading="eager"
                  className="object-contain object-center" sizes="200px" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <SlideNum n={26} />
    </div>
  );
}

// ─── SLIDE 27 · Technology Partners ────────────────────────────────────────

export function Slide27Partners() {
  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: ink panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "38%", background: INK }}>
        <InkGlow color={BL} />

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Our Ecosystem" color={BL} />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "2.6rem", color: "#ffffff" }}>
            Technology<br /><span style={{ color: BL }}>Partners</span>
          </h2>
          <DashRow a={BL} b={G} />
        </div>

        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            Tier-1 global brands powering every solution we design and deliver.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={[{ value: `${partners.items.length}`, label: "Global Partners" }]} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: BL }} />
      </div>

      {/* ── Right: partner grid — logos only, no card boxes */}
      <div className="flex-1 flex flex-col pl-12 pr-12 py-10 gap-6">

        <div className="flex items-end justify-between flex-shrink-0">
          <div>
            <Kicker text="Technology Ecosystem" color={BLD} />
            <h3 className="font-display font-black leading-none" style={{ fontSize: "1.8rem", color: TW }}>
              Brands We Build With
            </h3>
          </div>
          <p className="font-body text-[9px] tracking-[0.14em] pb-1" style={{ color: T3 }}>
            {partners.items.length} technology partners
          </p>
        </div>

        <div className="flex-1 grid grid-cols-5 content-center gap-x-6 gap-y-8">
          {partners.items.map((p) => (
            <div key={p.name} className="flex flex-col items-center justify-center gap-2">
              <div className="relative w-full" style={{ height: 52 }}>
                <Image src={p.logo} alt={p.name} fill loading="eager"
                  className="object-contain" sizes="160px" />
              </div>
              <p className="font-body text-[8px] text-center tracking-[0.1em] font-medium" style={{ color: T3 }}>
                {p.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <SlideNum n={27} />
    </div>
  );
}

// ─── SLIDE 28 · Contact ────────────────────────────────────────────────────

export function Slide28Contact() {
  const details = [
    { icon: <Phone     size={18} strokeWidth={1.6} />, label: "Call Us",  value: company.phone },
    { icon: <Mail      size={18} strokeWidth={1.6} />, label: "Email",    value: company.email },
    { icon: <Building2 size={18} strokeWidth={1.6} />, label: "Visit Us", value: company.address },
    { icon: <Globe     size={18} strokeWidth={1.6} />, label: "Website",  value: company.website },
  ];

  return (
    <div style={{ ...SLIDE, background: L0, display: "flex" }}>

      {/* ── Left: deep green-ink brand panel ── */}
      <div className="relative flex-shrink-0 flex flex-col justify-between overflow-hidden"
        style={{ width: "42%", background: INK }}>

        <InkGlow />

        {/* Top brand block */}
        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pt-12">
          <BrandLockup onInk />
          <Eyebrow text="Get In Touch" />
          <h2 className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "3.4rem", color: "#ffffff" }}>
            Let&rsquo;s<br />
            Build<br />
            <span style={{ color: G }}>Together</span>
          </h2>
          <DashRow />
        </div>

        {/* Bottom stats + closing line */}
        <div className="relative z-10 flex flex-col gap-6 pl-12 pr-10 pb-12">
          <p className="font-body text-[11px] leading-relaxed max-w-[92%]" style={{ color: IS }}>
            From first consultation to commissioning and long-term support — one partner
            for technology, engineering, and procurement.
          </p>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)" }} />
          <InkStats items={stats.slice(0, 3)} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: G }} />
      </div>

      {/* ── Right: contact detail cards ── */}
      <div className="flex-1 flex flex-col justify-center pl-12 pr-12 py-12 gap-7">

        <div>
          <Kicker text="Contact Information" />
          <h3 className="font-display font-black leading-none" style={{ fontSize: "1.9rem", color: TW }}>
            Reach Us Directly
          </h3>
        </div>

        {/* 2×2 detail cards */}
        <div className="grid grid-cols-2 gap-4">
          {details.map((d, i) => {
            const accent = i % 2 === 0 ? GD : BLD;
            return (
              <div key={d.label}
                className="relative flex flex-col gap-3 p-5 rounded-xl overflow-hidden"
                style={{ background: SF, border: `1px solid ${BR}` }}>
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
                <div className="w-10 h-10 flex items-center justify-center rounded-lg"
                  style={{ background: `${accent}14`, color: accent }}>
                  {d.icon}
                </div>
                <div>
                  <p className="font-body text-[8px] font-bold tracking-[0.24em] uppercase mb-1" style={{ color: T3 }}>
                    {d.label}
                  </p>
                  <p className="font-body text-[12px] font-medium leading-snug" style={{ color: T1 }}>
                    {d.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing CTA strip */}
        <div className="flex items-center justify-between px-5 py-4 rounded-xl" style={{ background: INK }}>
          <div className="flex items-center gap-3">
            <ArrowRight size={16} strokeWidth={2} style={{ color: G }} />
            <p className="font-body text-[11px] font-semibold" style={{ color: IW }}>
              Ready to start your next project?
            </p>
          </div>
          <p className="font-body text-[11px] font-bold tracking-[0.08em]" style={{ color: G }}>
            {company.website}
          </p>
        </div>
      </div>

      <SlideNum n={28} />
    </div>
  );
}

// ─── Slide registry ──────────────────────────────────────────────────────────

export const TOTAL = 28;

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
  { id: "project13",    label: "Project 13",    Component: Slide23Project13 },
  { id: "team1",        label: "Team 1",        Component: Slide24Team1 },
  { id: "team2",        label: "Team 2",        Component: Slide25Team2 },
  { id: "clients",      label: "Clients",       Component: Slide26Clients },
  { id: "partners",     label: "Partners",      Component: Slide27Partners },
  { id: "contact",      label: "Contact",       Component: Slide28Contact },
];
