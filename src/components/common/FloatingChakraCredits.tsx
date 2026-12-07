'use client';

import React, { useEffect, useRef, useState } from 'react';

const BLADE_ANGLES = Array.from({ length: 16 }, (_, i) => i * 22.5);
const SPOKE_ANGLES = Array.from({ length: 8 }, (_, i) => i * 45);
const MEDALLION_SPOKES = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 30 * Math.PI) / 180;
  return {
    x1: Number((103 + Math.cos(angle) * 24).toFixed(2)),
    y1: Number((103 + Math.sin(angle) * 24).toFixed(2)),
    x2: Number((103 + Math.cos(angle) * 86).toFixed(2)),
    y2: Number((103 + Math.sin(angle) * 86).toFixed(2)),
  };
});

export const FloatingChakraCredits: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => {
    setRotationDeg((prev) => prev + (isOpen ? -240 : 240));
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setRotationDeg((prev) => prev - 240);
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRotationDeg((prev) => prev - 240);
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
      className="fixed bottom-5 right-5 z-40 select-none"
      aria-label="Chakravyuh 2.0 Craft Credits"
    >
      {/* Compact Circular Ancient Parchment Medallion */}
      <div
        id="chakra-credits-seal"
        role="dialog"
        aria-hidden={!isOpen}
        aria-label="Website Craft Credits"
        className={`absolute bottom-[68px] right-0 w-[210px] h-[210px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-bottom-right ${
          isOpen
            ? 'opacity-100 scale-100 rotate-0 pointer-events-auto'
            : 'opacity-0 scale-50 -rotate-12 pointer-events-none'
        }`}
        style={{
          background:
            'radial-gradient(circle at 38% 32%, #fbf1d8 0%, #f1dfb7 58%, #dfc38d 88%, #c9a25e 100%)',
          boxShadow:
            '0 14px 34px rgba(20, 9, 3, 0.55), 0 0 0 1.5px rgba(217, 150, 31, 0.78), inset 0 0 24px rgba(107, 58, 30, 0.22)',
        }}
      >
        {/* Inner Ancient Ornamental Gold Ring + Watermark Chakra */}
        <svg
          viewBox="0 0 206 206"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <circle
            cx="103"
            cy="103"
            r="96"
            fill="none"
            stroke="#8c5814"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <circle
            cx="103"
            cy="103"
            r="90"
            fill="none"
            stroke="#a87020"
            strokeWidth="0.9"
            strokeDasharray="2.5 3.5"
            strokeOpacity="0.7"
          />
          {/* Faint Watermark Mandala Spokes */}
          <g stroke="#8c5814" strokeOpacity="0.11" fill="none">
            <circle cx="103" cy="103" r="46" strokeWidth="1" />
            <circle cx="103" cy="103" r="24" strokeWidth="0.8" />
            {MEDALLION_SPOKES.map((s, idx) => (
              <line key={idx} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth="0.8" />
            ))}
          </g>
          {/* Cardinal Vedic Diamond Accents */}
          <polygon points="103,5 106,9 103,13 100,9" fill="#9c6214" opacity="0.8" />
          <polygon points="103,193 106,197 103,201 100,197" fill="#9c6214" opacity="0.8" />
          <polygon points="5,103 9,100 13,103 9,106" fill="#9c6214" opacity="0.8" />
          <polygon points="193,103 197,100 201,103 197,106" fill="#9c6214" opacity="0.8" />
        </svg>

        {/* Inscribed Credits Copy */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center px-6 py-5">
          <span className="font-label text-[8.5px] uppercase tracking-[0.22em] text-[#7c5327] font-bold mb-2">
            ✦ Crafted By ✦
          </span>

          {/* Highlighted Lead Developer */}
          <div className="flex flex-col items-center">
            <span className="font-label text-[9px] uppercase tracking-[0.16em] text-[#8f5610] font-extrabold">
              Lead Developer
            </span>
            <span className="mt-0.5 font-headline text-[15.5px] leading-tight font-extrabold text-[#2a1408] tracking-wide">
              Sibsankar
            </span>
          </div>

          <div
            aria-hidden="true"
            className="my-2 w-20 h-px bg-gradient-to-r from-transparent via-[#9c6214]/55 to-transparent"
          />

          {/* UI/UX Designer (smaller text scale, bold name) */}
          <div className="flex flex-col items-center opacity-90">
            <span className="font-label text-[8px] uppercase tracking-[0.14em] text-[#73512d] font-semibold">
              UI / UX Designer
            </span>
            <span className="mt-0.5 font-headline text-[13px] leading-tight font-extrabold text-[#2a1408] tracking-wide">
              Pritish Kumar
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-Right Floating Sculpted Sudarshana Chakra Trigger (56px) */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls="chakra-credits-seal"
        aria-label={isOpen ? 'Close craft credits' : 'View website craft credits'}
        title="Chakravyuh Craft Credits"
        className="group relative w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-b from-[#331708] via-[#1c0b04] to-[#0e0502] border-2 border-gold-rich/85 hover:border-gold-highlight shadow-[0_10px_26px_rgba(18,8,2,0.72),0_0_20px_rgba(217,150,31,0.34)] hover:shadow-[0_12px_30px_rgba(18,8,2,0.82),0_0_28px_rgba(242,184,75,0.58)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      >
        {/* Subtle Ambient Sacred Aura Pulse */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1 rounded-full border border-gold-highlight/30 transition-opacity duration-300 ${
            isOpen ? 'opacity-100 animate-ping' : 'opacity-45 group-hover:opacity-85'
          }`}
          style={{ animationDuration: '2.6s' }}
        />

        {/* Continuous Slow Cosmic Rotation Wrapper */}
        <span className="w-11 h-11 flex items-center justify-center animate-[spin_26s_linear_infinite] group-hover:[animation-duration:8s] motion-reduce:animate-none">
          {/* Interactive Click Rotation SVG */}
          <svg
            viewBox="0 0 80 80"
            aria-hidden="true"
            className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]"
            style={{ transform: `rotate(${rotationDeg}deg)` }}
          >
            <defs>
              <linearGradient id="chakraRimMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF2B8" />
                <stop offset="30%" stopColor="#F5BD4E" />
                <stop offset="68%" stopColor="#B97517" />
                <stop offset="100%" stopColor="#FFE189" />
              </linearGradient>
              <linearGradient id="chakraBladeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF5C8" />
                <stop offset="50%" stopColor="#EEAD38" />
                <stop offset="100%" stopColor="#8C520C" />
              </linearGradient>
              <radialGradient id="chakraCoreGem" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFF9DB" />
                <stop offset="35%" stopColor="#FF9B2F" />
                <stop offset="75%" stopColor="#B63A12" />
                <stop offset="100%" stopColor="#4A1104" />
              </radialGradient>
              <radialGradient id="chakraInnerPlate" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B1A09" />
                <stop offset="70%" stopColor="#210D04" />
                <stop offset="100%" stopColor="#120602" />
              </radialGradient>
            </defs>

            {/* Dark Recessed Inner Backing */}
            <circle cx="40" cy="40" r="28" fill="url(#chakraInnerPlate)" />

            {/* 16 Swept Curved Sudarshana Razor Blades */}
            {BLADE_ANGLES.map((deg) => (
              <path
                key={`blade-${deg}`}
                d="M 40 2.5 C 43.2 7.5 45.2 10.5 43.8 14.5 L 38.4 13.8 C 39.2 9.5 39.2 6.2 40 2.5 Z"
                fill="url(#chakraBladeMetal)"
                stroke="#5C3207"
                strokeWidth="0.45"
                transform={`rotate(${deg} 40 40)`}
              />
            ))}

            {/* Sculpted Outer Bevel Ring & Rivet Track */}
            <circle
              cx="40"
              cy="40"
              r="26.5"
              fill="none"
              stroke="url(#chakraRimMetal)"
              strokeWidth="4.2"
            />
            <circle
              cx="40"
              cy="40"
              r="28.3"
              fill="none"
              stroke="#FFF3C4"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
            <circle
              cx="40"
              cy="40"
              r="24.2"
              fill="none"
              stroke="#4D2806"
              strokeWidth="0.9"
            />

            {/* 8 Sculpted Tapered Lotus/Vajra Spokes + Gold Rivets */}
            {SPOKE_ANGLES.map((deg) => (
              <g key={`spoke-${deg}`} transform={`rotate(${deg} 40 40)`}>
                <path
                  d="M 38.6 15.5 L 41.4 15.5 L 42.3 29.5 L 37.7 29.5 Z"
                  fill="url(#chakraRimMetal)"
                  stroke="#4D2806"
                  strokeWidth="0.5"
                />
                <circle cx="40" cy="26.5" r="1.25" fill="#FFF3C4" />
              </g>
            ))}

            {/* Intricate Inner Lotus Mandala Collar */}
            <circle
              cx="40"
              cy="40"
              r="12.2"
              fill="#1E0C04"
              stroke="url(#chakraRimMetal)"
              strokeWidth="2.4"
            />
            <circle
              cx="40"
              cy="40"
              r="9.4"
              fill="none"
              stroke="#F2B84B"
              strokeDasharray="1.8 2.2"
              strokeOpacity="0.85"
              strokeWidth="1"
            />

            {/* Glowing Central Surya/Agni Jewel */}
            <circle
              cx="40"
              cy="40"
              r="6.2"
              fill="url(#chakraCoreGem)"
              stroke="url(#chakraRimMetal)"
              strokeWidth="1.5"
            />
            <circle cx="38.2" cy="38.2" r="1.6" fill="#FFFBE6" opacity="0.9" />
          </svg>
        </span>
      </button>
    </div>
  );
};

export default FloatingChakraCredits;
