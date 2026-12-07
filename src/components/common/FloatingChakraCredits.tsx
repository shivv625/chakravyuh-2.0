'use client';

import React, { useEffect, useRef, useState } from 'react';

const OUTER_PETAL_ANGLES = Array.from({ length: 16 }, (_, i) => i * 22.5);
const SEAL_PETAL_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);
const CARDINAL_ANGLES = [0, 90, 180, 270];
const RIM_DOT_ANGLES = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);

export const FloatingChakraCredits: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => {
    setRotationDeg((prev) => prev + (isOpen ? -180 : 180));
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setRotationDeg((prev) => prev - 180);
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRotationDeg((prev) => prev - 180);
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 select-none"
      aria-label="Chakravyuh 2.0 Craft Credits"
    >
      {/* Expanded Ancient Illuminated Circular Seal (X trigger overlaps bottom-right rim like artwork) */}
      <div
        id="chakra-credits-seal"
        role="dialog"
        aria-hidden={!isOpen}
        aria-label="Website Craft Credits"
        className={`absolute bottom-[-6px] right-[-6px] w-[240px] h-[240px] sm:w-[272px] sm:h-[272px] rounded-full transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] origin-bottom-right ${
          isOpen
            ? 'opacity-100 scale-100 rotate-0 pointer-events-auto'
            : 'opacity-0 scale-50 -rotate-12 pointer-events-none'
        }`}
      >
        {/* Outer Continuous Scalloped Gold Crown Frame + Ancient Temple & Clouds Face */}
        <svg
          viewBox="0 0 320 320"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none drop-shadow-[0_18px_40px_rgba(14,6,2,0.82)]"
        >
          <defs>
            <radialGradient id="sealParchmentBg" cx="46%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#FDF3D7" />
              <stop offset="54%" stopColor="#F3DDB0" />
              <stop offset="84%" stopColor="#DCBC7F" />
              <stop offset="100%" stopColor="#B8843B" />
            </radialGradient>
            <linearGradient id="sealGoldMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF6CA" />
              <stop offset="28%" stopColor="#F5BD47" />
              <stop offset="65%" stopColor="#B66F12" />
              <stop offset="100%" stopColor="#FFE594" />
            </linearGradient>
            <linearGradient id="sealGoldPetal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF8D4" />
              <stop offset="48%" stopColor="#EEA832" />
              <stop offset="100%" stopColor="#814708" />
            </linearGradient>
            <radialGradient id="sealAura" cx="50%" cy="50%" r="50%">
              <stop offset="68%" stopColor="#F2B84B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F2B84B" stopOpacity="0" />
            </radialGradient>
            <clipPath id="sealInnerClip">
              <circle cx="160" cy="160" r="118" />
            </clipPath>
          </defs>

          {/* Soft Golden Halo */}
          <circle cx="160" cy="160" r="162" fill="url(#sealAura)" />

          {/* 24 Overlapping Sculpted Golden Flame-Lotus Petals */}
          {SEAL_PETAL_ANGLES.map((deg) => (
            <g key={`petal-${deg}`} transform={`rotate(${deg} 160 160)`}>
              <path
                d="M 160 13 C 168 23 176 28 178 39 L 142 39 C 144 28 152 23 160 13 Z"
                fill="url(#sealGoldPetal)"
                stroke="#4F2604"
                strokeWidth="0.95"
              />
              <path
                d="M 160 16 C 163 24 166 29 167 37 L 160 37 Z"
                fill="#FFF4BA"
                opacity="0.48"
              />
            </g>
          ))}

          {/* 4 Ornate Cardinal Crown Finials (N / E / S / W) */}
          {CARDINAL_ANGLES.map((deg) => (
            <g key={`card-${deg}`} transform={`rotate(${deg} 160 160)`}>
              <path
                d="M 160 3 C 169 17 178 24 180 36 L 160 40 L 140 36 C 142 24 151 17 160 3 Z"
                fill="url(#sealGoldMetal)"
                stroke="#462003"
                strokeWidth="1.2"
              />
              <path
                d="M 160 6 L 169 32 L 160 37 Z"
                fill="#FFF1B8"
                opacity="0.58"
              />
            </g>
          ))}

          {/* Sculpted Outer & Inner Brass Bezels */}
          <circle
            cx="160"
            cy="160"
            r="128"
            fill="#562A06"
            stroke="url(#sealGoldMetal)"
            strokeWidth="7.5"
          />
          <circle
            cx="160"
            cy="160"
            r="131.8"
            fill="none"
            stroke="#FFF5C8"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          />
          <circle
            cx="160"
            cy="160"
            r="122.5"
            fill="none"
            stroke="url(#sealGoldMetal)"
            strokeWidth="3.2"
          />

          {/* Parchment Interior Face with Ancient Temple & Clouds Illustration */}
          <g clipPath="url(#sealInnerClip)">
            <circle cx="160" cy="160" r="119" fill="url(#sealParchmentBg)" />

            {/* Left Ancient Temple Shikhara + Waving Flag */}
            <g fill="#9A6424" opacity="0.25">
              <rect x="44" y="138" width="44" height="86" />
              <path d="M 48 138 Q 52 108 66 94 Q 80 108 84 138 Z" />
              <rect x="53" y="122" width="26" height="5" rx="1" />
              <rect x="57" y="111" width="18" height="4" rx="1" />
              <circle cx="66" cy="90" r="4.5" />
              <line x1="66" y1="86" x2="66" y2="70" stroke="#9A6424" strokeWidth="1.8" />
              <path d="M 66 71 Q 78 73 84 77 Q 76 79 66 80 Z" />
              <rect x="54" y="152" width="7" height="26" rx="3.5" fill="#774815" />
              <rect x="70" y="152" width="7" height="26" rx="3.5" fill="#774815" />
            </g>

            {/* Distant Right Temple Silhouette */}
            <g fill="#A6712E" opacity="0.16">
              <path d="M 234 206 L 234 158 Q 246 141 258 158 L 258 206 Z" />
              <circle cx="246" cy="140" r="3.5" />
            </g>

            {/* Rolling Vedic Cloud Swirls along Bottom Rim */}
            <g fill="#B37A32" opacity="0.26">
              <path d="M 35 232 Q 68 214 98 228 Q 126 216 158 232 Q 192 218 226 234 Q 256 222 286 240 L 286 290 L 35 290 Z" />
              <path
                d="M 86 246 Q 99 234 113 244 Q 123 252 110 256"
                fill="none"
                stroke="#8A5418"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 176 244 Q 192 230 208 242 Q 218 252 202 258"
                fill="none"
                stroke="#8A5418"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>

            {/* Delicate Inner Parchment Ring */}
            <circle
              cx="160"
              cy="160"
              r="113"
              fill="none"
              stroke="#7A4914"
              strokeOpacity="0.48"
              strokeWidth="1"
            />
            <circle
              cx="160"
              cy="160"
              r="110"
              fill="none"
              stroke="#8C5818"
              strokeOpacity="0.28"
              strokeDasharray="2 3"
              strokeWidth="0.8"
            />
          </g>

          {/* Subtle Golden Sparks around Outer Perimeter */}
          <circle cx="44" cy="56" r="1.9" fill="#FFE699" opacity="0.92" />
          <circle cx="274" cy="52" r="2.1" fill="#FFE699" opacity="0.88" />
          <circle cx="34" cy="238" r="1.7" fill="#FFD36B" opacity="0.85" />
          <circle cx="294" cy="182" r="1.6" fill="#FFE699" opacity="0.82" />
        </svg>

        {/* Inscribed Royal Credits Content */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center px-9 pb-3">
          {/* Top Sacred Lotus Emblem */}
          <svg
            viewBox="0 0 36 22"
            aria-hidden="true"
            className="w-7 h-4 mb-1 text-[#8F5512]"
          >
            <path
              d="M18 2 C21 8 22 13 18 18 C14 13 15 8 18 2 Z"
              fill="#D48B22"
              stroke="#5A2F08"
              strokeWidth="0.8"
            />
            <path
              d="M18 17 C12 15 8 10 9 5 C14 7 16 11 18 17 Z"
              fill="#E5A235"
              stroke="#5A2F08"
              strokeWidth="0.7"
            />
            <path
              d="M18 17 C24 15 28 10 27 5 C22 7 20 11 18 17 Z"
              fill="#E5A235"
              stroke="#5A2F08"
              strokeWidth="0.7"
            />
            <path
              d="M18 18 C10 19 4 16 3 11 C9 12 13 14 18 18 Z"
              fill="#C67B18"
              stroke="#5A2F08"
              strokeWidth="0.7"
            />
            <path
              d="M18 18 C26 19 32 16 33 11 C27 12 23 14 18 18 Z"
              fill="#C67B18"
              stroke="#5A2F08"
              strokeWidth="0.7"
            />
            <line
              x1="7"
              y1="20"
              x2="29"
              y2="20"
              stroke="#7A4914"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>

          {/* CRAFTED BY Title */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-[8px] text-[#5B310C]">&#9830;</span>
            <span className="font-headline text-[10px] tracking-[0.22em] font-bold text-[#381B08] uppercase">
              Crafted By
            </span>
            <span className="text-[8px] text-[#5B310C]">&#9830;</span>
          </div>

          {/* Dark Pointed Ribbon Pill: LEAD DEVELOPER */}
          <div
            className="inline-flex items-center gap-1.5 px-4 py-[3px] bg-[#3A1D0E] border border-[#C68928]/75 shadow-[0_2px_6px_rgba(40,18,4,0.35)]"
            style={{
              clipPath: 'polygon(6% 0%, 94% 0%, 100% 50%, 94% 100%, 6% 100%, 0% 50%)',
            }}
          >
            <span className="text-[7px] text-[#F2B84B]">&#9830;</span>
            <span className="font-label text-[8.5px] uppercase tracking-[0.16em] text-[#FCE4A6] font-extrabold leading-none">
              Lead Developer
            </span>
            <span className="text-[7px] text-[#F2B84B]">&#9830;</span>
          </div>

          <span
            className="mt-1 font-headline text-[19px] leading-tight font-extrabold text-[#2A1305] tracking-[0.03em]"
            style={{ fontVariant: 'small-caps' }}
          >
            Sibsankar
          </span>

          {/* Horizontal Divider with Tiny Center Lotus */}
          <div className="my-1.5 flex items-center justify-center gap-2 w-36">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#8B5516]/65" />
            <svg viewBox="0 0 24 14" aria-hidden="true" className="w-4 h-2.5 shrink-0">
              <path d="M12 1 C14 5 14 9 12 12 C10 9 10 5 12 1 Z" fill="#C9821E" />
              <path d="M12 12 C7 11 5 7 6 4 C9 6 11 8 12 12 Z" fill="#DDA036" />
              <path d="M12 12 C17 11 19 7 18 4 C15 6 13 8 12 12 Z" fill="#DDA036" />
            </svg>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8B5516]/65" />
          </div>

          {/* Dark Pointed Ribbon Pill: UI/UX DESIGNER */}
          <div
            className="inline-flex items-center gap-1.5 px-4 py-[3px] bg-[#3A1D0E] border border-[#C68928]/75 shadow-[0_2px_6px_rgba(40,18,4,0.35)]"
            style={{
              clipPath: 'polygon(6% 0%, 94% 0%, 100% 50%, 94% 100%, 6% 100%, 0% 50%)',
            }}
          >
            <span className="text-[7px] text-[#F2B84B]">&#9830;</span>
            <span className="font-label text-[8px] uppercase tracking-[0.15em] text-[#FCE4A6] font-bold leading-none">
              UI/UX Designer
            </span>
            <span className="text-[7px] text-[#F2B84B]">&#9830;</span>
          </div>

          <span
            className="mt-1 font-headline text-[16px] leading-tight font-extrabold text-[#2A1305] tracking-[0.02em]"
            style={{ fontVariant: 'small-caps' }}
          >
            Pritish Kumar
          </span>
        </div>
      </div>

      {/* Floating Ornate Om / Close Chakra Medallion */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls="chakra-credits-seal"
        aria-label={isOpen ? 'Close craft credits' : 'View website craft credits'}
        title="Chakravyuh Craft Credits"
        className="group relative z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-transparent transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
      >
        {/* Outer Soft Radiant Glow Ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-full bg-[radial-gradient(circle,rgba(242,184,75,0.44)_0%,rgba(242,184,75,0.08)_58%,transparent_75%)] opacity-85 group-hover:opacity-100 transition-opacity duration-300"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full border border-[#F2B84B]/30"
        />

        {/* Rotating Outer Ornate 16-Petal Chakra Bezel */}
        <span className="absolute inset-0 flex items-center justify-center animate-[spin_28s_linear_infinite] group-hover:[animation-duration:9s] motion-reduce:animate-none">
          <svg
            viewBox="0 0 88 88"
            aria-hidden="true"
            className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_6px_14px_rgba(12,4,1,0.85)]"
            style={{ transform: `rotate(${rotationDeg}deg)` }}
          >
            <defs>
              <linearGradient id="omBezelGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF5C4" />
                <stop offset="32%" stopColor="#F5BD47" />
                <stop offset="68%" stopColor="#B87014" />
                <stop offset="100%" stopColor="#FFE48D" />
              </linearGradient>
              <linearGradient id="omPetalGold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF7D4" />
                <stop offset="50%" stopColor="#F0B136" />
                <stop offset="100%" stopColor="#894C09" />
              </linearGradient>
              <radialGradient id="omInnerDark" cx="50%" cy="46%" r="54%">
                <stop offset="0%" stopColor="#461E0A" />
                <stop offset="65%" stopColor="#260E03" />
                <stop offset="100%" stopColor="#140601" />
              </radialGradient>
            </defs>

            {/* 16 Overlapping Sculpted Lotus-Chakra Points */}
            {OUTER_PETAL_ANGLES.map((deg) => (
              <g key={`petal-${deg}`} transform={`rotate(${deg} 44 44)`}>
                <path
                  d="M 44 2.2 C 47.8 7.5 51.2 10.2 52 15 L 36 15 C 36.8 10.2 40.2 7.5 44 2.2 Z"
                  fill="url(#omPetalGold)"
                  stroke="#4C2404"
                  strokeWidth="0.65"
                />
                <path d="M 44 3.5 L 44 14.2" stroke="#FFF6CB" strokeOpacity="0.6" strokeWidth="0.6" />
              </g>
            ))}

            {/* 4 Accent Spires on Cardinals */}
            {CARDINAL_ANGLES.map((deg) => (
              <g key={`om-card-${deg}`} transform={`rotate(${deg} 44 44)`}>
                <path
                  d="M 44 0.5 L 49 11.5 L 44 14.5 L 39 11.5 Z"
                  fill="url(#omBezelGold)"
                  stroke="#421E03"
                  strokeWidth="0.7"
                />
              </g>
            ))}

            {/* Thick Sculpted Golden Outer & Recessed Grooved Rings */}
            <circle
              cx="44"
              cy="44"
              r="30.5"
              fill="#5D3008"
              stroke="url(#omBezelGold)"
              strokeWidth="4.2"
            />
            <circle
              cx="44"
              cy="44"
              r="32.4"
              fill="none"
              stroke="#FFF6CB"
              strokeOpacity="0.55"
              strokeWidth="0.7"
            />
            <circle
              cx="44"
              cy="44"
              r="26"
              fill="url(#omInnerDark)"
              stroke="url(#omBezelGold)"
              strokeWidth="2.4"
            />
            <circle
              cx="44"
              cy="44"
              r="22.8"
              fill="none"
              stroke="#D9982E"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />

            {/* 8 Subtle Golden Bead Dots inside Recessed Rim */}
            {RIM_DOT_ANGLES.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = Number((44 + Math.cos(rad) * 24.4).toFixed(2));
              const cy = Number((44 + Math.sin(rad) * 24.4).toFixed(2));
              return <circle key={deg} cx={cx} cy={cy} r="1.15" fill="#FFE69A" />;
            })}
          </svg>
        </span>

        {/* Centerpiece: Luminous Om (Closed) transitioning smoothly to X (Open) */}
        <span className="relative z-10 w-8 h-8 flex items-center justify-center pointer-events-none">
          <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full transition-all duration-300 ${
              isOpen ? 'opacity-0 scale-50 rotate-90' : 'opacity-100 scale-100 rotate-0'
            }`}
          >
            <defs>
              <linearGradient id="omGlyphGold" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#FFF9D6" />
                <stop offset="45%" stopColor="#F5BD47" />
                <stop offset="100%" stopColor="#C97D16" />
              </linearGradient>
              <filter id="omSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="1" stdDeviation="1.4" floodColor="#FFB732" floodOpacity="0.55" />
              </filter>
            </defs>
            <g filter="url(#omSoftGlow)" fill="url(#omGlyphGold)">
              <text
                x="32"
                y="46"
                textAnchor="middle"
                fontSize="38"
                fontWeight="700"
                style={{
                  fontFamily:
                    '"Kohinoor Devanagari", "Noto Serif Devanagari", "Nirmala UI", "Mangal", serif',
                }}
              >
                ॐ
              </text>
            </g>
          </svg>

          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`w-5 h-5 transition-all duration-300 ${
              isOpen ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-90'
            }`}
          >
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="#FFF2C6"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
    </div>
  );
};

export default FloatingChakraCredits;
