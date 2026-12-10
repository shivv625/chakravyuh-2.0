'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { PATRONS } from '@/data/patrons';
import { Crown, X } from 'lucide-react';

interface PatronageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PatronageModal: React.FC<PatronageModalProps> = ({ isOpen, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="patronage-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="patronage-heading"
      className="fixed inset-0 z-[60] bg-[#160802] overflow-y-auto overflow-x-clip text-navy-ink animate-fade-in"
    >
      {/* Epic Kurukshetra Battlefield Canvas + Warm Golden Vignette + Faint Chakravyuh Mandala */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 scale-105"
          style={{ backgroundImage: "url('/assets/battlefield_warpath_bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_22%,rgba(242,184,75,0.20)_0%,rgba(58,29,14,0.82)_48%,rgba(16,6,2,0.97)_100%)]" />
        {/* Concentric Sacred Chakravyuh Mandala Geometry */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(1250px,135vw)] h-[min(1250px,135vw)] text-gold-highlight/15 animate-chakra"
          viewBox="0 0 1200 1200"
          fill="none"
        >
          <circle cx="600" cy="600" r="560" stroke="currentColor" strokeWidth="1.2" strokeDasharray="8 12" />
          <circle cx="600" cy="600" r="470" stroke="currentColor" strokeWidth="1" />
          <circle cx="600" cy="600" r="380" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 9" />
          <circle cx="600" cy="600" r="285" stroke="currentColor" strokeWidth="1" />
          <circle cx="600" cy="600" r="185" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 7" />
          <g stroke="currentColor" strokeWidth="0.9" opacity="0.75">
            <line x1="600" y1="20" x2="600" y2="1180" />
            <line x1="20" y1="600" x2="1180" y2="600" />
            <line x1="189" y1="189" x2="1011" y2="1011" />
            <line x1="1011" y1="189" x2="189" y2="1011" />
          </g>
        </svg>
      </div>

      {/* Sticky Top Heritage Bar */}
      <header className="sticky top-0 z-20 bg-[#1D0B04]/92 backdrop-blur-md border-b border-gold-rich/55 shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-gold-highlight/85 bg-dark-chocolate shrink-0 shadow-[0_0_14px_rgba(242,184,75,0.28)]">
              <Image
                src="/assets/chakravyuh_logo.png"
                alt="CHAKRAVYUH 2.0 Official Logo"
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm sm:text-base font-bold tracking-wider text-cream-parchment leading-none">
                  CHAKRAVYUH <span className="text-gold-highlight">2.0</span>
                </span>
              </div>
              <p className="font-label text-[10px] sm:text-xs uppercase tracking-widest text-gold-highlight/80 mt-0.5 truncate">
                GITA Autonomous College · Royal Patronage
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close patronage section"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-rich/80 bg-dark-chocolate/90 hover:bg-gold-highlight text-gold-highlight hover:text-dark-chocolate font-label text-xs uppercase tracking-widest font-bold shadow-md transition-all cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </header>

      {/* Main Ceremonial Patronage Exhibition Frame */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="relative rounded-2xl sm:rounded-3xl border-2 border-gold-highlight/85 bg-[#FAF2DC] p-5 sm:p-8 md:p-10 shadow-[0_28px_80px_rgba(0,0,0,0.65)] overflow-hidden">
          {/* Aged Parchment Paper Texture Layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-85"
            style={{ backgroundImage: "url('/assets/light_parchment_texture.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,245,0.45)_0%,rgba(242,184,75,0.08)_65%,rgba(107,58,30,0.16)_100%)]"
          />

          {/* Ornate Vedic Golden Corner Brackets */}
          <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold-rich z-10" />
          <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-gold-rich z-10" />
          <span className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-gold-rich z-10" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-gold-rich z-10" />

          {/* Section Heading */}
          <div className="relative z-10 text-center flex flex-col items-center gap-3 pb-7 sm:pb-9 border-b border-gold-rich/40">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-dark-chocolate text-gold-highlight border border-gold-rich ribbon-pill shadow-xs">
              <Crown className="w-3.5 h-3.5 text-gold-highlight" />
              <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-[0.2em] font-bold">
                Royal Advisory &amp; Leadership
              </span>
            </div>

            <h1
              id="patronage-heading"
              className="font-display text-display-md-mobile sm:text-display-md text-dark-chocolate uppercase tracking-wide"
            >
              Patronage
            </h1>

            <p className="font-body text-sm sm:text-body-md text-navy-ink/85 max-w-2xl text-pretty">
              Guided by the visionary leadership of{' '}
              <strong className="text-bronze-brown">GITA Autonomous College, Bhubaneswar</strong>,
              whose mentorship empowers young innovators across the 36-hour national battlefield.
            </p>
          </div>

          {/* 4-Patron Sequential Royal Honour Cards */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-7 sm:pt-9">
            {PATRONS.map((patron) => (
              <article
                key={patron.id}
                className="group relative rounded-2xl bg-gradient-to-br from-[#2C1408] via-dark-chocolate to-[#160802] border-2 border-gold-rich/75 hover:border-gold-highlight p-5 sm:p-6 shadow-xl hover:shadow-[0_14px_36px_rgba(217,150,31,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-center gap-5 overflow-hidden"
              >
                {/* Ambient Golden Backlight Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gold-highlight/10 blur-2xl group-hover:bg-gold-highlight/20 transition-colors"
                />

                {/* Ornate Inner Corner Flourishes */}
                <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-gold-rich/60 group-hover:border-gold-highlight transition-colors" />
                <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-gold-rich/60 group-hover:border-gold-highlight transition-colors" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-gold-rich/60 group-hover:border-gold-highlight transition-colors" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-gold-rich/60 group-hover:border-gold-highlight transition-colors" />

                {/* Double-Bezel Portrait Frame */}
                <div className="relative w-32 h-36 sm:w-36 sm:h-40 rounded-xl p-1 bg-gradient-to-b from-gold-highlight via-gold-rich to-bronze-brown shadow-lg shrink-0">
                  <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#F9F1DF] border border-dark-chocolate/40">
                    <Image
                      src={patron.photoUrl}
                      alt={`${patron.name} — ${patron.designation} of ${patron.institution}`}
                      fill
                      priority
                      sizes="160px"
                      style={{ objectPosition: patron.photoPosition || '50% 20%' }}
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-dark-chocolate border border-gold-highlight text-[10px] font-mono font-bold text-gold-highlight tracking-widest shadow-sm whitespace-nowrap">
                    0{patron.id}
                  </span>
                </div>

                {/* Dignitary Name & Designation */}
                <div className="relative z-10 flex-1 min-w-0 text-center sm:text-left flex flex-col items-center sm:items-start gap-2 pt-2 sm:pt-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-bronze-brown/70 border border-gold-rich/60 font-label text-[10px] uppercase tracking-[0.16em] text-gold-highlight font-bold">
                    {patron.designation}
                  </span>

                  <h2 className="font-display text-lg sm:text-xl font-black text-cream-parchment leading-snug group-hover:text-gold-highlight transition-colors">
                    {patron.name}
                  </h2>

                  <div className="w-16 h-px bg-gradient-to-r from-gold-highlight/80 via-gold-rich/50 to-transparent" />

                  <p className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider text-cream-parchment/85">
                    {patron.institution}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Ceremonial Caption */}
          <div className="relative z-10 mt-8 pt-5 border-t border-gold-rich/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <span className="font-label text-xs uppercase tracking-widest text-bronze-brown font-bold">
              GITA Autonomous College, Bhubaneswar · Odisha
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-navy-ink/75">
              Chakravyuh 2.0 · National Level 36-Hour Hackathon
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatronageModal;
