'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Clock,
} from 'lucide-react';

interface PhaseItem {
  id: string;
  roman: string;
  title: string;
  datetime: string;
  tagline: string;
  objectives: string[];
  status: 'active' | 'upcoming' | 'grand';
  x: number; // Desktop SVG coordinate (0 - 1200)
  y: number; // Desktop SVG coordinate (0 - 240)
  image: string;
  alt: string;
}

export const TimelineSection: React.FC = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState<number | null>(null);

  const phases: PhaseItem[] = [
    {
      id: 'phase-1',
      roman: 'I',
      title: 'Registration Open',
      datetime: '8th Dec 2026 · 10:00 AM',
      tagline: 'Conch Blow of Warfare',
      objectives: [
        'Squad formation: 3 to 5 members per team',
        'Cross-department & inter-college squads welcome',
        'Registration fee is ₹250 (50% New Year Offer — was ₹499)',
      ],
      status: 'active',
      x: 200,
      y: 48,
      image: '/assets/phase_01_conch.jpg',
      alt: 'Ancient warrior blowing a golden Shankha conch',
    },
    {
      id: 'phase-2',
      roman: 'II',
      title: 'Registration Closes',
      datetime: '10th Jan · 11:59 PM',
      tagline: 'Sealing the Gates',
      objectives: [
        'Final squad roster lock on portal',
        'Initial approach synopsis & domain lock',
        'Verification of student IDs',
      ],
      status: 'upcoming',
      x: 400,
      y: 122,
      image: '/assets/phase_02_scroll.jpg',
      alt: 'Royal Bhojpatra war scroll sealed with wax',
    },
    {
      id: 'phase-3',
      roman: 'III',
      title: 'Shortlisting Team Announcement',
      datetime: 'Will be announced soon',
      tagline: 'Chosen Warriors of the Arena',
      objectives: [
        'Top 30 teams will be shortlisted',
        'Physical attendance confirmation at GITA Autonomous College',
        'Get Ready for 36 hrs Hackathon Sprint',
      ],
      status: 'upcoming',
      x: 600,
      y: 48,
      image: '/assets/phase_03_archers.jpg',
      alt: 'Golden Gandiva bow and arrows',
    },
    {
      id: 'phase-4',
      roman: 'IV',
      title: 'Final Hackathon',
      datetime: 'Feb 16th – 17th 2027',
      tagline: 'The 36-Hour Kurukshetra Siege',
      objectives: [
        '36 hrs hackathon - 24 hrs of building',
        'Complimentary meals, refreshments, and rest zones',
        'Free exciting goodies',
      ],
      status: 'grand',
      x: 800,
      y: 122,
      image: '/assets/phase_04_battle.jpg',
      alt: 'Ancient Indian sandstone war pavilion',
    },
    {
      id: 'phase-5',
      roman: 'V',
      title: 'Result Announcement',
      datetime: 'Feb 17th 2027 · Evening',
      tagline: 'Victory & Grand Consecration',
      objectives: [
        '₹1,00,000 Prize Pool',
        'Prestigious Chakravyuh 2.0 Memento Award',
        'Recognition from the college',
      ],
      status: 'grand',
      x: 1000,
      y: 48,
      image: '/assets/phase_05_victory.jpg',
      alt: 'Radiant golden victory crown and Sudarshana Chakra',
    },
  ];

  const activeRathIndex = activePhaseIndex ?? 0;
  const currentPhase = phases[activeRathIndex];

  // Helper renderer for each desktop ancient manuscript roll card
  const renderManuscriptCard = (idx: number) => {
    const p = phases[idx];
    const isSelected = activePhaseIndex === idx;

    return (
      <article
        key={p.id}
        onClick={() => setActivePhaseIndex(isSelected ? null : idx)}
        onMouseEnter={() => setActivePhaseIndex(idx)}
        onMouseLeave={() => setActivePhaseIndex(null)}
        className={`col-span-4 rounded-2xl p-2.5 sm:p-3 shadow-xl cursor-pointer select-none group relative overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          isSelected
            ? 'bg-gradient-to-b from-[#2E1508] via-[#1B0A03] to-[#291206] border-2 border-gold-highlight shadow-[0_25px_60px_rgba(10,4,1,0.95),0_0_35px_rgba(242,184,75,0.35),inset_0_0_25px_rgba(242,184,75,0.12)] z-30 scale-[1.02]'
            : 'bg-gradient-to-b from-[#1C0D05] via-[#140803] to-[#1A0B04] border-2 border-gold-rich/50 hover:border-gold-highlight/80 z-20'
        }`}
      >
        {/* Dynamic Manuscript Parchment Illumination & Vedic Rune Watermark */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isSelected ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Golden Parchment Radial Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(242,184,75,0.22)_0%,rgba(217,150,31,0.07)_55%,transparent_85%)]" />

          {/* Deckled Edge Parchment Texture Lines */}
          <div className="absolute left-1 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-gold-highlight/40 to-transparent" />
          <div className="absolute right-1 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-gold-highlight/40 to-transparent" />

          {/* Golden Ambient Corner Flare */}
          <div className="absolute -top-14 -right-14 w-36 h-36 bg-gold-highlight/15 rounded-full blur-2xl" />
          <div className="absolute -bottom-14 -left-14 w-36 h-36 bg-saffron/15 rounded-full blur-2xl" />
        </div>

        {/* Top Ancient Manuscript Cylindrical Roller Rod (3D Gilded Scroll Handle) */}
        <div className="relative -mx-3 -mt-3 sm:-mx-3.5 sm:-mt-3.5 mb-2.5 flex items-center justify-between z-10">
          {/* Left Carved Finial Knob */}
          <div className="w-2.5 h-4 sm:w-3 sm:h-5 rounded-l bg-gradient-to-r from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-black/60 shadow-sm shrink-0" />

          {/* Cylindrical Rod Body with Metallic Sandstone Highlight */}
          <div className="flex-1 h-3 sm:h-3.5 mx-0.5 rounded-full bg-gradient-to-b from-[#F2B84B] via-[#FFF3D1] to-[#8B4513] border border-[#5C2E0B] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_2px_4px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-shimmer" />
          </div>

          {/* Right Carved Finial Knob */}
          <div className="w-2.5 h-4 sm:w-3 sm:h-5 rounded-r bg-gradient-to-l from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-black/60 shadow-sm shrink-0" />
        </div>

        {/* Ornate Vedic Corner Brackets (Smoothly reveal on selected) */}
        <div
          className={`pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isSelected ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="absolute top-4 left-2.5 w-3 h-3 border-t-2 border-l-2 border-gold-highlight/90 pointer-events-none" />
          <span className="absolute top-4 right-2.5 w-3 h-3 border-t-2 border-r-2 border-gold-highlight/90 pointer-events-none" />
          <span className="absolute bottom-5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-gold-highlight/90 pointer-events-none" />
          <span className="absolute bottom-5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-gold-highlight/90 pointer-events-none" />
        </div>

        {/* Card Header Section (Visible in both rolled and unrolled state) */}
        <div className="relative z-10 flex items-center gap-2.5">
          {/* Visible Thematic Thumbnail Image */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border-2 border-gold-highlight/80 shrink-0 shadow-md bg-black/40">
            <Image
              src={p.image}
              alt={p.alt}
              fill
              sizes="64px"
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-dark-chocolate/90 border border-gold-highlight/90 font-display text-[10px] font-bold text-gold-highlight shadow-xs leading-none">
              {p.roman}
            </span>
          </div>

          {/* Summary Text Column */}
          <div className="min-w-0 flex-1 flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="font-label text-[10px] uppercase tracking-wider text-gold-highlight font-bold truncate">
                Phase {p.roman} · {p.tagline}
              </span>
              {isSelected && (
                <span className="shrink-0 w-2 h-2 rounded-full bg-gold-highlight animate-ping" />
              )}
            </div>

            <h3
              className={`font-display text-base font-bold leading-snug transition-colors duration-500 ${
                isSelected ? 'text-cream-parchment' : 'text-cream-parchment/90 group-hover:text-gold-highlight'
              }`}
            >
              {p.title}
            </h3>

            <div className="flex items-center gap-1.5 font-label text-xs uppercase text-cream-parchment/75 tabular-nums font-semibold">
              <Clock className="w-3 h-3 text-gold-highlight/80 shrink-0" />
              <span>{p.datetime}</span>
            </div>
          </div>
        </div>

        {/* Collapsed State: Royal Parchment Clasp Bar (Hidden when unrolled) */}
        <div
          className={`relative z-10 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isSelected ? 'max-h-0 opacity-0 overflow-hidden m-0 p-0' : 'max-h-8 opacity-100 mt-2.5 pt-1.5 border-t border-gold-rich/25'
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-label font-bold text-gold-highlight/80 uppercase tracking-wider group-hover:text-gold-highlight transition-colors">
            <span className="flex items-center gap-1">
              <span className="text-gold-highlight">📜</span> Battle Roll
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/40 border border-gold-rich/30 text-gold-highlight/90">
              Hover to Roll Down ▾
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* UNROLLING ANCIENT MANUSCRIPT (Rolls down smoothly on hover)    */}
        {/* ============================================================== */}
        <div
          className={`relative z-10 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden ${
            isSelected
              ? 'max-h-[500px] opacity-100 translate-y-0 scale-y-100 mt-3 pt-2.5 border-t border-gold-rich/35'
              : 'max-h-0 opacity-0 -translate-y-3 scale-y-95 pointer-events-none'
          }`}
          style={{ transformOrigin: 'top center' }}
        >
          {/* Decorative Manuscript Divider */}
          <div className="flex items-center gap-2 mb-2.5 opacity-80">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-highlight to-transparent" />
            <span className="text-gold-highlight text-[10px] tracking-widest font-serif font-bold">
              ◈ ROYAL BATTLE DIRECTIVE ◈
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-highlight to-transparent" />
          </div>

          {/* Mandatory Action Directives Protocol */}
          <div className="space-y-1 bg-black/25 p-2 rounded-lg border border-gold-rich/25">
            <span className="font-label text-[10px] uppercase tracking-wider text-gold-highlight font-bold block mb-1">
              Gate Action Protocol:
            </span>
            {p.objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-1.5 text-[11px] text-cream-parchment/90 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold-highlight shrink-0 mt-0.5" />
                <span>{obj}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Ancient Manuscript Cylindrical Roller Rod (Rolls Down with the scroll) */}
        <div className="relative -mx-3 -mb-3 sm:-mx-3.5 sm:-mb-3.5 mt-2.5 flex items-center justify-between z-10 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">
          {/* Left Carved Finial Knob */}
          <div className="w-2.5 h-4 sm:w-3 sm:h-5 rounded-l bg-gradient-to-r from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-black/60 shadow-sm shrink-0" />

          {/* Cylindrical Rod Body */}
          <div className="flex-1 h-3 sm:h-3.5 mx-0.5 rounded-full bg-gradient-to-b from-[#F2B84B] via-[#FFF3D1] to-[#8B4513] border border-[#5C2E0B] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_2px_5px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          </div>

          {/* Right Carved Finial Knob */}
          <div className="w-2.5 h-4 sm:w-3 sm:h-5 rounded-r bg-gradient-to-l from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-black/60 shadow-sm shrink-0" />
        </div>
      </article>
    );
  };

  return (
    <section
      id="timeline"
      className="relative py-10 md:py-12 lg:py-14 scroll-mt-20 md:scroll-mt-24 bg-light-surface-container-low text-navy-ink border-t-4 border-gold-rich overflow-hidden"
    >
      {/* Ancient Kurukshetra Battlefield Panoramic Map */}
      <div className="absolute inset-0 pointer-events-none opacity-80">
        <Image
          src="/assets/battlefield_warpath_bg.jpg"
          alt="Ancient Indian Kurukshetra battlefield map with war chariots and royal banners"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Atmospheric Kurukshetra Golden Dust Scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-parchment/40 via-cream-parchment/70 to-cream-parchment/50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-4 md:gap-5">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-dark-chocolate border border-gold-rich ribbon-pill font-label text-label-xs uppercase text-gold-highlight tracking-widest font-bold shadow-xs">
            <span>Kurukshetra Battle Progression</span>
          </div>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-chocolate uppercase tracking-tight font-bold">
            Roadmap Timeline
          </h2>

          <p className="font-headline text-xs sm:text-sm uppercase tracking-widest text-bronze-brown font-bold max-w-xl text-pretty">
            36 Hour National Level Hackathon
          </p>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP INTERACTIVE BATTLEFIELD WARPATH (md and up)           */}
        {/* ============================================================== */}
        <div className="hidden md:block relative w-full max-w-6xl mx-auto">
          {/* Top Row: Phase I (x=200), Phase III (x=600), Phase V (x=1000) */}
          <div className="grid grid-cols-12 gap-4 items-start relative z-20">
            {[0, 2, 4].map((idx) => renderManuscriptCard(idx))}
          </div>

          {/* SVG BATTLEFIELD WARPATH & MYTHOLOGICAL RATH ANIMATION */}
          <div className="relative w-full z-30 my-1.5 md:my-2">
            <svg
              className="w-full h-auto block overflow-visible"
              viewBox="0 0 1200 170"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                {/* Golden Battlefield Sand Glow */}
                <filter id="warpath-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                {/* Chariot Track Gradient */}
                <linearGradient id="chariot-track-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C69214" />
                  <stop offset="50%" stopColor="#F2B84B" />
                  <stop offset="100%" stopColor="#D87D24" />
                </linearGradient>
              </defs>

              {/* Vertical Connectors from Top Cards to Wave Crests (y: 0 -> 48) */}
              <line x1="200" y1="0" x2="200" y2="48" stroke="#F2B84B" strokeWidth="2.5" strokeDasharray="4 4" />
              <line x1="600" y1="0" x2="600" y2="48" stroke="#F2B84B" strokeWidth="2.5" strokeDasharray="4 4" />
              <line x1="1000" y1="0" x2="1000" y2="48" stroke="#F2B84B" strokeWidth="2.5" strokeDasharray="4 4" />

              {/* Vertical Connectors from Wave Troughs to Bottom Cards (y: 122 -> 170) */}
              <line x1="400" y1="122" x2="400" y2="170" stroke="#F2B84B" strokeWidth="2.5" strokeDasharray="4 4" />
              <line x1="800" y1="122" x2="800" y2="170" stroke="#F2B84B" strokeWidth="2.5" strokeDasharray="4 4" />

              {/* 1. Deep Carved Stone War Trail in Kurukshetra Sand */}
              <path
                d="M 200 48 C 290 48, 310 122, 400 122 C 490 122, 510 48, 600 48 C 690 48, 710 122, 800 122 C 890 122, 910 48, 1000 48"
                stroke="#1B0C04"
                strokeWidth="28"
                strokeLinecap="round"
              />

              {/* 2. Outer Ornate Golden Sandstone Embankment */}
              <path
                d="M 200 48 C 290 48, 310 122, 400 122 C 490 122, 510 48, 600 48 C 690 48, 710 122, 800 122 C 890 122, 910 48, 1000 48"
                stroke="url(#chariot-track-gold)"
                strokeWidth="18"
                strokeLinecap="round"
              />

              {/* 3. Battlefield Chariot Wheel Ruts (Dual Track Grooves left by the Rath) */}
              <path
                d="M 200 48 C 290 48, 310 122, 400 122 C 490 122, 510 48, 600 48 C 690 48, 710 122, 800 122 C 890 122, 910 48, 1000 48"
                stroke="#3D1C06"
                strokeWidth="10"
                strokeLinecap="round"
              />

              {/* 4. Glowing Radiant Saffron Energy Runepath */}
              <path
                d="M 200 48 C 290 48, 310 122, 400 122 C 490 122, 510 48, 600 48 C 690 48, 710 122, 800 122 C 890 122, 910 48, 1000 48"
                stroke="#F2B84B"
                strokeWidth="2.5"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />

              {/* 5 Milestone Sudarshana Chakra Checkpoints */}
              {phases.map((p, idx) => {
                const isSelected = activeRathIndex === idx;

                return (
                  <g
                    key={p.id}
                    transform={`translate(${p.x}, ${p.y})`}
                    onClick={() => setActivePhaseIndex(activePhaseIndex === idx ? null : idx)}
                    onMouseEnter={() => setActivePhaseIndex(idx)}
                    className="cursor-pointer group/node"
                  >
                    {/* Generous Invisible Hover Hitbox for Instant Response */}
                    <circle cx="0" cy="0" r="34" fill="transparent" />

                    {/* Animated Pulsing Ring on Active Milestone */}
                    {isSelected && (
                      <circle
                        cx="0"
                        cy="0"
                        r="26"
                        fill="none"
                        stroke="#F2B84B"
                        strokeWidth="2.5"
                        className="animate-ping opacity-60"
                      />
                    )}

                    {/* Ornate Chakra Outer Rim */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isSelected ? 22 : 18}
                      fill={isSelected ? '#F2B84B' : '#200E06'}
                      stroke={isSelected ? '#200E06' : '#C69214'}
                      strokeWidth="3.5"
                      className="transition-all duration-300 shadow-lg"
                    />

                    {/* 8-Spoke Chakra Inner Hub */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isSelected ? 15 : 12}
                      fill={isSelected ? '#200E06' : '#3E1C0A'}
                      stroke="#F2B84B"
                      strokeWidth="1.5"
                    />

                    {/* Roman Numeral Center Marker */}
                    <text
                      x="0"
                      y="4.5"
                      textAnchor="middle"
                      fill="#F2B84B"
                      fontFamily="Cinzel, serif"
                      fontWeight="800"
                      fontSize={isSelected ? '13' : '11'}
                    >
                      {p.roman}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* MYTHOLOGICAL "RATH" (CHARIOT) - Smoothly Rides to the Active Phase on hover/click */}
            <div
              className="absolute pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] z-50"
              style={{
                left: `${(currentPhase.x / 1200) * 100}%`,
                top: `${(currentPhase.y / 170) * 100}%`,
                transform: 'translate(-50%, -58%)',
              }}
            >
              {/* Divine Celestial Chariot Token with 3D Depth & Glowing Aura */}
              <div className="relative flex flex-col items-center">
                {/* Floating Celestial Name Banner */}
                <div className="mb-0.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-dark-chocolate via-[#261208] to-dark-chocolate border border-gold-highlight text-gold-highlight font-label text-[10px] uppercase font-bold tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.6)] whitespace-nowrap animate-bounce">
                  Kapidhwaja Rath · Phase {currentPhase.roman}
                </div>

                {/* Chariot Artwork & Radiant Sun Aura */}
                <div className="relative w-24 h-16 sm:w-28 sm:h-20 filter drop-shadow-[0_10px_20px_rgba(242,184,75,0.75)]">
                  <Image
                    src="/assets/mythological_rath.png"
                    alt="Mythological Kurukshetra Chariot (Rath)"
                    fill
                    sizes="112px"
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Golden Sand Dust & Energy Wake beneath the Rath */}
                <div className="w-20 h-2.5 bg-gradient-to-r from-transparent via-gold-highlight/90 to-transparent blur-[3px] rounded-full mt-[-6px]" />
              </div>
            </div>
          </div>

          {/* Bottom Row: Phase II (x=400), Phase IV (x=800) */}
          <div className="grid grid-cols-12 gap-4 items-start relative z-20">
            <div className="col-span-2" />
            {[1, 3].map((idx) => renderManuscriptCard(idx))}
            <div className="col-span-2" />
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE VERTICAL ANCIENT MANUSCRIPT PROGRESSION (below md)     */}
        {/* ============================================================== */}
        <div className="md:hidden relative flex flex-col gap-4 pl-6 border-l-4 border-gold-rich">
          {phases.map((phase, idx) => {
            const isSelected = activePhaseIndex === idx;

            return (
              <article
                key={phase.id}
                onClick={() => setActivePhaseIndex(isSelected ? null : idx)}
                className={`relative rounded-2xl p-3 flex flex-col gap-2 shadow-lg cursor-pointer select-none overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#2E1508] via-[#1B0A03] to-[#291206] border-2 border-gold-highlight shadow-[0_4px_20px_rgba(242,184,75,0.35)]'
                    : 'bg-gradient-to-b from-[#1C0D05] to-[#140803] border border-gold-rich/50'
                }`}
              >
                {/* Mobile Top Scroll Dowel */}
                <div className="relative -mx-3 -mt-3 mb-1 flex items-center justify-between">
                  <div className="w-2 h-3 rounded-l bg-gold-rich border border-black/50 shrink-0" />
                  <div className="flex-1 h-2 mx-0.5 rounded-full bg-gradient-to-b from-gold-highlight to-bronze-brown border border-gold-rich/70" />
                  <div className="w-2 h-3 rounded-r bg-gold-rich border border-black/50 shrink-0" />
                </div>

                {/* Connector Node */}
                <span
                  className={`absolute -left-[33px] top-6 w-4 h-4 rounded-full border-2 border-dark-chocolate transition-colors duration-500 ${
                    isSelected ? 'bg-gold-highlight animate-pulse' : 'bg-gold-rich'
                  }`}
                />

                <div className="flex items-center gap-3 relative z-10">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-gold-highlight/80 shrink-0 shadow-sm">
                    <Image
                      src={phase.image}
                      alt={phase.alt}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-0.5 right-0.5 px-1 rounded bg-dark-chocolate/90 border border-gold-highlight text-[9px] font-display font-bold text-gold-highlight leading-none">
                      {phase.roman}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="font-label text-[10px] uppercase text-gold-highlight font-bold">
                      Phase {phase.roman} · {phase.tagline}
                    </span>
                    <h3 className="font-display text-sm font-bold text-cream-parchment leading-tight">
                      {phase.title}
                    </h3>
                    <span className="font-label text-xs uppercase text-cream-parchment/75 tabular-nums">
                      {phase.datetime}
                    </span>
                  </div>
                </div>

                {/* Expanded Manuscript Scroll on Mobile Selection */}
                <div
                  className={`transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden ${
                    isSelected ? 'max-h-[500px] opacity-100 mt-1 pt-2 border-t border-gold-rich/30' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="space-y-1 bg-black/25 p-2 rounded border border-gold-rich/20">
                    <span className="font-label text-[10px] uppercase text-gold-highlight font-bold block mb-0.5">
                      Action Protocol:
                    </span>
                    {phase.objectives.map((obj, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-cream-parchment/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-highlight shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Bottom Scroll Dowel */}
                <div className="relative -mx-3 -mb-3 mt-1 flex items-center justify-between">
                  <div className="w-2 h-3 rounded-l bg-gold-rich border border-black/50 shrink-0" />
                  <div className="flex-1 h-2 mx-0.5 rounded-full bg-gradient-to-b from-gold-highlight to-bronze-brown border border-gold-rich/70" />
                  <div className="w-2 h-3 rounded-r bg-gold-rich border border-black/50 shrink-0" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
