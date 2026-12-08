'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { SITE_CONFIG, ProblemStatement } from '@/content/site';
import {
  Download,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ShieldCheck,
  Compass,
  Flame,
  Lightbulb,
  ChevronRight,
} from 'lucide-react';

interface ProblemStatementsSectionProps {
  onRegisterClick?: (problemStatementId?: string) => void;
}

export const ProblemStatementsSection: React.FC<ProblemStatementsSectionProps> = ({
  onRegisterClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Manual scroll lock to prevent intermediate flicker/glitch during programmatic scroll
  const isManualScroll = useRef(false);
  const manualScrollTimer = useRef<NodeJS.Timeout | null>(null);

  const problemStatements: ProblemStatement[] = SITE_CONFIG.PROBLEM_STATEMENTS;
  const totalPS = problemStatements.length;

  // Icon mapping for tracks
  const getTrackIcon = (id: string) => {
    switch (id) {
      case 'ps-01':
        return <Compass className="w-4 h-4 text-gold-highlight" />;
      case 'ps-02':
        return <BrainCircuit className="w-4 h-4 text-gold-highlight" />;
      case 'ps-03':
        return <ShieldCheck className="w-4 h-4 text-gold-highlight" />;
      case 'ps-04':
        return <Flame className="w-4 h-4 text-gold-highlight" />;
      case 'ps-05':
      default:
        return <Lightbulb className="w-4 h-4 text-gold-highlight" />;
    }
  };

  // Sticky scroll listener with manual scroll debounce lock
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }

          // Mobile/tablet (< lg) uses direct horizontal tab selection instead of sticky scroll-runway switching
          if (window.innerWidth < 1024) {
            ticking = false;
            return;
          }

          const rect = containerRef.current.getBoundingClientRect();
          const totalScrollDistance = containerRef.current.offsetHeight - window.innerHeight;

          if (totalScrollDistance > 0) {
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / totalScrollDistance));
            setScrollProgress(progress);

            // ONLY calculate and update active index during natural scrolling, NOT during manual click jumps
            if (!isManualScroll.current) {
              const step = 1 / (totalPS - 1);
              const nextIndex = Math.min(
                totalPS - 1,
                Math.max(0, Math.round(progress / step))
              );
              setActiveIndex(nextIndex);
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (manualScrollTimer.current) {
        clearTimeout(manualScrollTimer.current);
      }
    };
  }, [totalPS]);

  // Click to jump cleanly without glitching intermediate problem statements
  const handleSelectPS = (index: number) => {
    isManualScroll.current = true;
    setActiveIndex(index);

    if (manualScrollTimer.current) {
      clearTimeout(manualScrollTimer.current);
    }

    if (containerRef.current && window.innerWidth >= 1024) {
      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const totalScrollDistance = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollDistance > 0) {
        const step = 1 / (totalPS - 1);
        const targetScroll = containerTop + (index * step) * totalScrollDistance;
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }

    // Release manual scroll lock once smooth scroll settles
    manualScrollTimer.current = setTimeout(() => {
      isManualScroll.current = false;
    }, 700);
  };

  const currentPS = problemStatements[activeIndex] || problemStatements[0];

  return (
    <section
      id="tracks"
      className="relative bg-cream-parchment border-t-2 border-gold-rich pb-20 md:pb-28 overflow-x-clip"
    >
      {/* Background Kurukshetra Soft Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(800px,100vw)] h-[min(800px,100vw)] sm:w-[800px] sm:h-[800px] rounded-full bg-gradient-to-tr from-gold-highlight/20 via-saffron/10 to-transparent blur-3xl" />
      </div>

      {/* Scroll Runway Container for Sticky Problem Statements (free-flowing on mobile < lg, sticky 225vh runway on desktop lg+) */}
      <div
        ref={containerRef}
        className="relative max-lg:!h-auto"
        style={{
          // 45vh per PS gives effortless, quick, and responsive transitions on desktop (reduced from 100vh)
          height: `${totalPS * 45}vh`,
        }}
      >
        {/* Sticky Screen Viewport Frame on Desktop; Full natural flow on Mobile */}
        <div className="relative py-8 lg:sticky lg:top-[70px] lg:h-[calc(100vh-4.375rem)] lg:max-h-[820px] flex flex-col justify-center lg:overflow-hidden lg:py-2">
        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full flex flex-col gap-3 lg:gap-2 lg:h-full lg:min-h-0 justify-between">
          {/* Section Header with Live Scroll Tracker */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 border-b border-gold-rich/40 pb-1 shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-label text-label-xs uppercase text-bronze-brown font-bold tracking-widest">
                  Problem Statements · Domains of Warfare
                </span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-gold-rich" />
                <span className="hidden sm:inline-block font-label text-label-xs text-saffron uppercase font-bold">
                  Scroll To Switch
                </span>
              </div>
              <h2 className="font-display text-headline-sm md:text-headline-md text-bronze-brown leading-tight">
                Tracks &amp; Problem Statements
              </h2>
            </div>

            {/* Stepper with Live Progress Indicator */}
            <div className="flex items-center gap-3 bg-dark-chocolate/90 text-cream-parchment px-4 py-1.5 rounded-full border border-gold-rich/50 shadow-sm self-stretch sm:self-auto justify-between sm:justify-start">
              <span className="font-label text-label-xs uppercase text-gold-highlight font-bold tracking-wider">
                PS {String(activeIndex + 1).padStart(2, '0')} of {String(totalPS).padStart(2, '0')}
              </span>

              {/* Progress Stepper Bars */}
              <div className="flex items-center gap-1.5">
                {problemStatements.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectPS(i)}
                    aria-label={`Jump to Problem Statement ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'w-7 bg-gold-highlight shadow-[0_0_10px_rgba(242,184,75,0.9)]'
                        : i < activeIndex
                        ? 'w-2.5 bg-gold-rich/70'
                        : 'w-2.5 bg-cream-parchment/30'
                    }`}
                  />
                ))}
              </div>

              <span className="text-label-xs text-cream-parchment/70 hidden md:inline font-mono">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
          </div>

          {/* Master-Detail 5+7 Fixed Showcase on Desktop; Horizontal Tab Strip + Full Card on Mobile */}
          <div className="lg:flex-1 lg:min-h-0 bg-dark-chocolate text-cream-parchment border-2 border-gold-highlight rounded-xl p-2.5 md:p-3.5 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4 items-stretch lg:overflow-hidden">
            {/* Left 5 Cols: 5 Interactive PS Selector Cards */}
            <div
              className="lg:col-span-5 flex flex-col gap-1.5 md:gap-2 lg:h-full lg:min-h-0 select-none"
              role="tablist"
              aria-label="Select a problem statement"
            >
              <div className="flex lg:hidden items-center justify-between px-1 pb-0.5">
                <span className="font-label text-[10px] uppercase text-gold-highlight font-bold tracking-wider">
                  Swipe or Tap Track
                </span>
                <span className="font-label text-[10px] uppercase text-cream-parchment/60">
                  {activeIndex + 1} / {totalPS}
                </span>
              </div>
              <div className="hidden lg:flex items-center justify-between pb-1 px-1 border-b border-gold-rich/20 shrink-0">
                <span className="font-label text-label-xs uppercase text-gold-highlight/90 font-bold tracking-wider">
                  Challenge Headings
                </span>
                <span className="font-label text-label-xs uppercase text-cream-parchment/60 font-medium">
                  Scroll or Click to Switch
                </span>
              </div>

              <div className="lg:flex-1 lg:min-h-0 flex flex-row overflow-x-auto snap-x snap-mandatory pb-1.5 lg:pb-0 lg:flex-col lg:overflow-visible lg:justify-between gap-2">
                {problemStatements.map((ps, idx) => {
                  const isSelected = activeIndex === idx;

                  return (
                    <button
                      key={ps.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectPS(idx)}
                      className={`max-lg:min-w-[232px] max-lg:max-w-[250px] max-lg:snap-start shrink-0 lg:shrink lg:flex-1 lg:min-h-0 lg:w-full text-left rounded-lg px-2.5 py-2 md:px-3 md:py-2 flex items-center gap-2.5 lg:gap-3 transition-all duration-300 relative group overflow-hidden ${
                        isSelected
                          ? 'border-2 border-gold-highlight bg-bronze-brown/85 shadow-[0_4px_20px_rgba(242,184,75,0.3)]'
                          : 'border border-gold-rich/40 bg-dark-chocolate/80 hover:bg-bronze-brown/40 hover:border-gold-rich/70 opacity-85 hover:opacity-100'
                      }`}
                    >
                      {/* Active Accent Bar */}
                      {isSelected && (
                        <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-gold-highlight via-saffron to-gold-highlight" />
                      )}

                      {/* Thumbnail Artwork (Balanced size that fits 5 cards without clipping) */}
                      <div className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-md overflow-hidden border border-gold-highlight/85 shrink-0 bg-dark-chocolate shadow-sm">
                        <Image
                          src={ps.image}
                          alt={ps.code}
                          fill
                          sizes="80px"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-0.5 right-0.5 px-1 py-0.5 rounded bg-dark-chocolate/90 border border-gold-highlight/80 font-mono text-[9px] font-bold text-gold-highlight leading-none shadow-xs">
                          {ps.code.replace('PS ', '')}
                        </span>
                      </div>

                      {/* Content: Astra Code, 1-Line Heading, and Track */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-label text-[10px] sm:text-[11px] uppercase text-gold-highlight font-bold tracking-wider shrink-0">
                            {ps.astraCode}
                          </span>
                        </div>

                        {/* 1-Line Heading */}
                        <h4
                          className={`font-display text-xs sm:text-sm md:text-[15px] font-bold truncate leading-tight transition-colors ${
                            isSelected ? 'text-cream-parchment' : 'text-cream-parchment/90 group-hover:text-gold-highlight'
                          }`}
                        >
                          {ps.heading}
                        </h4>

                        {/* Domain Subtitle */}
                        <span className="font-body text-[11px] text-cream-parchment/75 block truncate">
                          {ps.domain}
                        </span>
                      </div>

                      {/* Right Arrow / Chevron */}
                      <div className="shrink-0 self-center">
                        {isSelected ? (
                          <ArrowRight className="w-4 h-4 text-gold-highlight transition-transform duration-200 translate-x-0.5" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gold-rich/60 group-hover:text-gold-highlight" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 7 Cols: Active PS Spotlight Styled as an Ancient Manuscript Parchment Scroll */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden flex flex-col justify-between lg:h-full lg:min-h-0 shadow-2xl border-2 border-gold-rich/80 bg-[#FAF2DC]">
              {/* Clean Light-Colored Ancient Parchment Texture Background */}
              <div
                className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-90"
                style={{ backgroundImage: "url('/assets/light_parchment_texture.jpg')" }}
              />

              {/* Gentle Warm Aged Paper Edge Scrim (Leaves Center Bright & Legible) */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.35)_0%,rgba(217,150,31,0.06)_65%,rgba(107,58,30,0.18)_100%)] pointer-events-none" />

              {/* Ornate Ancient Manuscript Corner Flourishes */}
              <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-gold-rich/80 pointer-events-none z-20" />
              <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-gold-rich/80 pointer-events-none z-20" />
              <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-gold-rich/80 pointer-events-none z-20" />
              <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-gold-rich/80 pointer-events-none z-20" />

              {/* Top Ancient Manuscript Cylindrical Roller Rod */}
              <div className="relative px-3 pt-1 pb-0.5 flex items-center justify-between z-20 shrink-0">
                <div className="w-2.5 h-3 sm:h-3.5 rounded-l bg-gradient-to-r from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
                <div className="flex-1 h-2 sm:h-2.5 mx-0.5 rounded-full bg-gradient-to-b from-[#F2B84B] via-[#FFF3D1] to-[#8B4513] border border-[#5C2E0B] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_2px_4px_rgba(0,0,0,0.3)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-shimmer" />
                </div>
                <div className="w-2.5 h-3 sm:h-3.5 rounded-r bg-gradient-to-l from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
              </div>

              {/* Inner Dynamic Manuscript Content */}
              <div
                key={currentPS.id}
                className="flex-1 flex flex-col justify-between relative z-10 transition-all duration-300 ease-out min-h-0 overflow-hidden"
              >
                {/* 1. Horizontal Concept Art Banner (+15px taller for crisp artwork framing without clipping bottom) */}
                <div className="relative h-[127px] sm:h-[143px] md:h-[calc(18vh+15px)] md:min-h-[131px] md:max-h-[163px] w-full overflow-hidden border-y border-gold-rich/70 bg-dark-chocolate shrink-0 shadow-sm">
                  <Image
                    src={currentPS.image}
                    alt={currentPS.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                    priority
                  />
                  {/* Subtle Bottom & Top Edge Gradient for Meta Badges while keeping center artwork bright */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-chocolate/85 via-transparent to-dark-chocolate/25 pointer-events-none" />

                  {/* Top Badge Overlay */}
                  <div className="absolute top-2 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="px-2.5 py-0.5 bg-dark-chocolate/90 text-gold-highlight font-label text-[10px] sm:text-[11px] uppercase rounded-full font-bold border border-gold-rich/70 backdrop-blur-xs shadow-xs">
                      {currentPS.domain}
                    </span>

                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-gold-highlight bg-dark-chocolate/90 flex items-center justify-center shadow-xs">
                      {getTrackIcon(currentPS.id)}
                    </div>
                  </div>
                </div>

                {/* 2. Text Content & Challenge Scope on Light Ancient Parchment */}
                <div className="px-3.5 py-2.5 sm:px-4 sm:py-2 md:px-5 md:py-2 flex-1 flex flex-col justify-between gap-2 lg:gap-1.5 lg:min-h-0">
                  <div className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto flex flex-col justify-evenly gap-2 lg:gap-1.5 pr-0.5">
                    <div className="flex flex-col gap-1 lg:gap-0.5 shrink-0">
                      {/* PS Heading in Rich Dark Chocolate Calligraphic Ink */}
                      <h3 className="font-display text-[14px] sm:text-[14.5px] md:text-[15.5px] text-dark-chocolate font-black leading-tight drop-shadow-xs">
                        {currentPS.spotlightHeading || currentPS.heading}
                      </h3>

                      {/* Brief Description */}
                      <p className="font-body text-xs sm:text-[13px] text-navy-ink font-semibold leading-snug lg:line-clamp-3">
                        {currentPS.brief}
                      </p>
                    </div>

                    {/* Key Technical Objectives Box: Inscribed on Cream Parchment Tablet with High Contrast */}
                    <div className="bg-cream-parchment/95 border-2 border-gold-rich/60 rounded-xl px-3.5 py-1.5 sm:px-4 sm:py-2 shrink-0 shadow-xs backdrop-blur-xs">
                      <span className="font-label text-[11px] sm:text-xs uppercase text-bronze-brown block mb-1 font-black tracking-wider">
                        Key Technical Objectives &amp; Scope
                      </span>
                      <ul className="font-body text-[11.5px] sm:text-xs md:text-[13px] text-navy-ink flex flex-col gap-0.5 font-bold leading-snug">
                        {currentPS.challengePrompts.map((prompt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-burnt-orange font-black text-base leading-none mt-0.5 shrink-0">•</span>
                            <span>{prompt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 3. Bottom Action Bar: Wraps cleanly on narrow mobile, stays pinned on desktop */}
                  <div className="shrink-0 pt-2 lg:pt-1.5 border-t border-gold-rich/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3">
                    {/* Left: Radiant Gold "Download PS Dossier" CTA */}
                    <a
                      href={currentPS.driveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2 bg-gradient-to-r from-gold-highlight via-gold-rich to-gold-highlight text-dark-chocolate hover:brightness-105 font-headline text-xs sm:text-sm uppercase font-black tracking-wider rounded-lg border-2 border-gold-rich shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group/btn shrink-0"
                      title="Download complete Problem Statement document from Google Drive"
                    >
                      <div className="w-5 h-5 rounded-md bg-dark-chocolate/15 flex items-center justify-center">
                        <Download className="w-3.5 h-3.5 text-dark-chocolate group-hover/btn:translate-y-0.5 transition-transform" />
                      </div>
                      <span>Download PS Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-dark-chocolate/80 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>

                    {/* Right: Royal "Lock This PS" Button */}
                    <button
                      type="button"
                      onClick={() => onRegisterClick?.(currentPS.id)}
                      className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2 bg-dark-chocolate text-gold-highlight border-2 border-gold-rich/80 rounded-lg font-headline text-xs sm:text-sm uppercase tracking-wider font-extrabold hover:bg-bronze-brown hover:border-gold-highlight hover:text-cream-parchment hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 group/lock cursor-pointer"
                    >
                      <span>Lock This PS</span>
                      <ArrowRight className="w-4 h-4 text-gold-highlight group-hover/lock:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Ancient Manuscript Cylindrical Roller Rod */}
              <div className="relative px-3 pb-1 pt-0.5 flex items-center justify-between z-20 shrink-0">
                <div className="w-2.5 h-3 sm:h-3.5 rounded-l bg-gradient-to-r from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
                <div className="flex-1 h-2 sm:h-2.5 mx-0.5 rounded-full bg-gradient-to-b from-[#F2B84B] via-[#FFF3D1] to-[#8B4513] border border-[#5C2E0B] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_2px_4px_rgba(0,0,0,0.3)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                </div>
                <div className="w-2.5 h-3 sm:h-3.5 rounded-r bg-gradient-to-l from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default ProblemStatementsSection;
