"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft, ChevronRight, LayoutGrid, Download, Maximize2, Minimize2,
  Sun, Moon,
} from "lucide-react";
import { SLIDES, TOTAL, DeckThemeProvider, type DeckThemeName } from "./slides";

type SlideDef = (typeof SLIDES)[number];

// ── SlideThumb ───────────────────────────────────────────────────
// Renders a slide inside a 16:9 box scaled to the box's measured width,
// so every thumbnail fits exactly the way the main stage does.
function SlideThumb({ slide, index, active, theme }: { slide: SlideDef; index: number; active: boolean; theme: DeckThemeName }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.1);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const obs = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / 1280);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div
        ref={boxRef}
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: "16/9",
          outline: active ? "2px solid var(--chrome-active)" : "1px solid var(--chrome-thumb-border)",
        }}
      >
        <div
          className="pointer-events-none absolute top-0 left-0"
          style={{
            width: 1280,
            height: 720,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <DeckThemeProvider theme={theme}>
            <slide.Component />
          </DeckThemeProvider>
        </div>
      </div>
      <p
        className="mt-1 text-[9px] text-center truncate"
        style={{ color: active ? "var(--chrome-active)" : "var(--chrome-thumb-label)" }}
      >
        {String(index + 1).padStart(2, "0")} {slide.label}
      </p>
    </>
  );
}

// ── ScaledSlide ──────────────────────────────────────────────────
function useContainerScale(ref: React.RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      setScale(width / 1280);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return scale;
}

function ScaledSlide({
  children, fading, fullscreen,
}: {
  children: React.ReactNode;
  fading: boolean;
  fullscreen: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scale = useContainerScale(containerRef);

  return (
    <div
      className="relative"
      style={{
        width: "100%",
        // In fullscreen the viewport is 100vh with no toolbar offsets
        maxWidth: fullscreen
          ? "calc(100vh * 16 / 9)"
          : "calc((100vh - 88px) * 16 / 9)",
        aspectRatio: "16 / 9",
        margin: "0 auto",
        flexShrink: 0,
      }}
    >
      <div ref={containerRef} className="absolute inset-0" />
      <div
        className="absolute transition-opacity duration-150"
        style={{
          width:  1280,
          height: 720,
          top:    "50%",
          left:   "50%",
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: "center center",
          opacity: fading ? 0 : 1,
          boxShadow: fullscreen ? "none" : "var(--slide-shadow)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function DeckPlayer() {
  const [current, setCurrent]       = useState(0);
  const [thumbsOpen, setThumbsOpen] = useState(false);
  const [fading, setFading]         = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // null = not yet hydrated (avoids SSR/client mismatch from localStorage)
  const [chromeLight, setChromeLight] = useState<boolean | null>(null);

  const shellRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // ── Chrome theme: restore persisted preference after mount ───────
  useEffect(() => {
    try {
      setChromeLight(localStorage.getItem("ngt-chrome-theme") !== "dark");
    } catch {
      setChromeLight(true);
    }
  }, []);

  const toggleChromeTheme = useCallback(() => {
    setChromeLight(v => {
      const next = v === false; // null → true (light), false → true, true → false
      try {
        localStorage.setItem("ngt-chrome-theme", next ? "light" : "dark");
      } catch {}
      return next;
    });
  }, []);

  // ── Navigation ───────────────────────────────────────────────────
  const go = useCallback((index: number) => {
    if (index < 0 || index >= TOTAL || index === current) return;
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 150);
  }, [current]);

  const prev = useCallback(() => go(current - 1), [current, go]);
  const next = useCallback(() => go(current + 1), [current, go]);

  // ── Fullscreen API ───────────────────────────────────────────────
  const enterFullscreen = useCallback(async () => {
    try {
      await shellRef.current?.requestFullscreen();
    } catch {}
  }, []);

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
    } catch {}
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) exitFullscreen();
    else enterFullscreen();
  }, [isFullscreen, enterFullscreen, exitFullscreen]);

  // Keep state in sync with browser fullscreen changes (e.g. user presses Esc)
  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      // Close thumbs panel when going fullscreen to maximise slide area
      if (document.fullscreenElement) setThumbsOpen(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // ── Keyboard ─────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft"  || e.key === "ArrowUp")                    { e.preventDefault(); prev(); }
      if (e.key === "Escape")  setThumbsOpen(false); // browser handles fs exit
      if (e.key === "f" || e.key === "F") toggleFullscreen();
      if (e.key === "t" || e.key === "T") toggleChromeTheme();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, toggleFullscreen, toggleChromeTheme]);

  // ── Touch swipe ──────────────────────────────────────────────────
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev();
    touchStartX.current = null;
  };

  const ActiveSlide = SLIDES[current].Component;
  // Treat null (pre-hydration) as true so SSR and first client render match
  const isLight = chromeLight !== false;
  const deckTheme = isLight ? "light" : "dark";

  return (
    <>
      {/* ── SCREEN: full-window deck player ── */}
      <div
        ref={shellRef}
        className={`deck-shell fixed inset-0 flex flex-col${isLight ? " chrome-light" : ""}`}
        style={{ background: "var(--shell-bg)", userSelect: "none" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* ── Top toolbar — hidden in fullscreen ── */}
        {!isFullscreen && (
          <div
            className="deck-controls flex-shrink-0 flex items-center justify-between px-5 h-11 border-b"
            style={{ background: "var(--chrome-bg)", borderColor: "var(--chrome-border)" }}
          >
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div style={{ height: 24, flexShrink: 0, display: "flex", alignItems: "center" }}>
                <Image src="/logo.png" alt="NGT" width={96} height={24}
                  style={{ height: 24, width: "auto", display: "block" }} priority />
              </div>
              <span className="text-xs" style={{ color: "var(--chrome-caption)", lineHeight: 1 }}>
                Company Profile
              </span>
            </div>

            {/* Current slide name */}
            <span className="text-xs font-medium tracking-wide" style={{ color: "var(--chrome-label)" }}>
              {SLIDES[current].label}
            </span>

            {/* Right buttons */}
            <div className="flex items-center gap-1.5">
              {/* Thumbnails toggle */}
              <button
                onClick={() => setThumbsOpen((v) => !v)}
                title="Slide panel"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors"
                style={{ color: thumbsOpen ? "var(--chrome-active)" : "var(--chrome-btn-dim)" }}
              >
                <LayoutGrid size={14} strokeWidth={1.8} />
                <span className="hidden sm:inline">Slides</span>
              </button>

              {/* Chrome theme toggle */}
              <button
                onClick={toggleChromeTheme}
                title="Toggle light / dark theme for the whole deck (T)"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors"
                style={{ color: "var(--chrome-btn-dim)" }}
              >
                {isLight ? <Sun size={14} strokeWidth={1.8} /> : <Moon size={14} strokeWidth={1.8} />}
                <span className="hidden sm:inline">{isLight ? "Light" : "Dark"}</span>
              </button>

              {/* Fullscreen toggle */}
              <button
                onClick={toggleFullscreen}
                title="Fullscreen (F)"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors"
                style={{ color: "var(--chrome-btn-dim)" }}
              >
                <Maximize2 size={14} strokeWidth={1.8} />
                <span className="hidden sm:inline">Fullscreen</span>
              </button>

              {/* Export PDF */}
              <button
                onClick={() => window.print()}
                title="Export all slides as PDF"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-opacity hover:opacity-90"
                style={{ background: "var(--chrome-cta-bg)", color: "var(--chrome-cta-ink)" }}
              >
                <Download size={13} strokeWidth={2.5} />
                <span className="hidden sm:inline">Export PDF</span>
              </button>
            </div>
          </div>
        )}

        {/* ── Middle: thumbnails sidebar + slide stage ── */}
        <div className="flex flex-1 min-h-0 overflow-hidden">

          {/* Thumbnails panel — only in non-fullscreen */}
          {!isFullscreen && thumbsOpen && (
            <div
              className="deck-thumbnails flex-shrink-0 w-40 border-r overflow-y-auto py-3 px-2.5 flex flex-col gap-2.5"
              style={{ background: "var(--chrome-bg)", borderColor: "var(--chrome-border)" }}
            >
              {SLIDES.map((slide, i) => (
                <button key={slide.id} onClick={() => go(i)} className="w-full text-left">
                  <SlideThumb slide={slide} index={i} active={i === current} theme={deckTheme} />
                </button>
              ))}
            </div>
          )}

          {/* Slide stage */}
          <div
            className="deck-stage flex-1 flex items-center justify-center min-w-0 overflow-hidden"
            style={{ padding: isFullscreen ? 0 : "16px 24px" }}
          >
            <ScaledSlide fading={fading} fullscreen={isFullscreen}>
              <DeckThemeProvider theme={deckTheme}>
                <ActiveSlide />
              </DeckThemeProvider>
            </ScaledSlide>
          </div>
        </div>

        {/* ── Bottom nav bar ── */}
        {!isFullscreen && (
          <div
            className="deck-controls flex-shrink-0 flex items-center justify-between px-5 h-11 border-t"
            style={{ background: "var(--chrome-bg)", borderColor: "var(--chrome-border)" }}
          >
            <button
              onClick={prev}
              disabled={current === 0}
              className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 transition-all disabled:opacity-20"
              style={{ color: "var(--chrome-btn)" }}
            >
              <ChevronLeft size={15} strokeWidth={2} />
              Prev
            </button>

            {/* Progress dots */}
            <div className="flex items-center gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className="rounded-full transition-all duration-200"
                  style={{
                    width:      i === current ? 20 : 6,
                    height:     6,
                    background: i === current ? "var(--chrome-active)" : "var(--chrome-dot)",
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              disabled={current === TOTAL - 1}
              className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 transition-all disabled:opacity-20"
              style={{ color: "var(--chrome-btn)" }}
            >
              Next
              <ChevronRight size={15} strokeWidth={2} />
            </button>
          </div>
        )}

        {/* ── Fullscreen overlay controls ──────────────────────────────
            Shown only in fullscreen: minimal nav arrows + exit button
            that fade out after a moment of inactivity.
        ─────────────────────────────────────────────────────────── */}
        {isFullscreen && (
          <FullscreenHUD
            current={current}
            onPrev={prev}
            onNext={next}
            onExit={exitFullscreen}
            canPrev={current > 0}
            canNext={current < TOTAL - 1}
          />
        )}
      </div>

      {/* ── PRINT ONLY ── */}
      <div className="print-slides">
        <DeckThemeProvider theme={deckTheme}>
          {SLIDES.map((slide) => (
            <div key={slide.id} className="slide-frame">
              <div className="slide-inner">
                <slide.Component />
              </div>
            </div>
          ))}
        </DeckThemeProvider>
      </div>
    </>
  );
}

// ── Fullscreen HUD ───────────────────────────────────────────────
// Minimal translucent controls that fade after 2 s of inactivity.
function FullscreenHUD({
  current, onPrev, onNext, onExit, canPrev, canNext,
}: {
  current: number;
  onPrev: () => void;
  onNext: () => void;
  onExit: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(() => {
    setVisible(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), 2500);
  }, []);

  useEffect(() => {
    show();
    window.addEventListener("mousemove", show);
    window.addEventListener("keydown", show);
    return () => {
      window.removeEventListener("mousemove", show);
      window.removeEventListener("keydown", show);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [show]);

  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Left arrow */}
      <button
        onClick={onPrev}
        disabled={!canPrev}
        className="pointer-events-auto absolute left-5 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all disabled:opacity-20 hover:scale-110"
        style={{ width: 48, height: 48, background: "var(--hud-bg)", color: "var(--hud-ink)", border: "1px solid var(--hud-border)" }}
      >
        <ChevronLeft size={22} strokeWidth={2} />
      </button>

      {/* Right arrow */}
      <button
        onClick={onNext}
        disabled={!canNext}
        className="pointer-events-auto absolute right-5 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all disabled:opacity-20 hover:scale-110"
        style={{ width: 48, height: 48, background: "var(--hud-bg)", color: "var(--hud-ink)", border: "1px solid var(--hud-border)" }}
      >
        <ChevronRight size={22} strokeWidth={2} />
      </button>

      {/* Top-right: slide label + exit button */}
      <div className="pointer-events-auto absolute top-4 right-5 flex items-center gap-3">
        <span className="text-[11px] font-medium tracking-wide"
          style={{ color: "var(--hud-counter)" }}>
          {String(current + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
        </span>
        <button
          onClick={onExit}
          title="Exit fullscreen (Esc)"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all hover:opacity-90"
          style={{ background: "var(--hud-bg)", color: "var(--hud-exit-ink)", border: "1px solid var(--hud-border)" }}
        >
          <Minimize2 size={13} strokeWidth={2} />
          Exit
        </button>
      </div>

      {/* Bottom: progress bar */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
        {Array.from({ length: TOTAL }).map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-200"
            style={{
              width:      i === current ? 20 : 6,
              height:     6,
              background: i === current ? "var(--chrome-active)" : "var(--chrome-dot-hud)",
              flexShrink: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}
