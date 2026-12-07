'use client';

import React from 'react';
import { InfiniteRibbon } from '@/components/ui/infinite-ribbon';
import { Flame, Shield, Swords, Zap } from 'lucide-react';

export const RibbonBannerSection: React.FC = () => {
  return (
    <section
      aria-label="Chakravyuh 2.0 announcement ribbons"
      className="relative w-full overflow-hidden overflow-x-clip py-7 sm:py-10 select-none bg-cream-parchment border-y border-gold-rich/25"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-radial from-gold-highlight/20 via-transparent to-transparent opacity-75"
      />

      <div className="relative flex flex-col items-center justify-center space-y-3 sm:space-y-4">
        {/* Ribbon 1: Royal Burnished Gold-Amber Gradient with Deep Espresso Ink */}
        <div className="-mx-12 w-[calc(100%+6rem)] sm:-mx-24 sm:w-[calc(100%+12rem)] relative z-10">
          <InfiniteRibbon
            duration={46}
            repeat={6}
            rotation={-1.8}
            className="bg-gradient-to-r from-[#B86E00] via-[#F2B84B] to-[#C87A08] py-2.5 sm:py-3 text-[#240F05] shadow-[0_8px_24px_rgba(58,29,14,0.28)] border-y-2 border-[#FFF3D1]/70"
          >
            <span className="inline-flex items-center gap-4 sm:gap-5 uppercase">
              <span className="font-display text-sm sm:text-base tracking-[0.18em] font-black text-[#240F05] drop-shadow-[0_1px_0_rgba(255,243,209,0.55)]">
                CHAKRAVYUH 2.0
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#240F05]/70" aria-hidden="true" />
              <span className="font-headline font-extrabold tracking-[0.16em] text-[11px] sm:text-xs bg-[#240F05] text-[#F7C96E] border border-[#F2B84B]/60 px-3 py-0.5 rounded-full shadow-sm">
                REGISTRATIONS ARE LIVE SOON
              </span>
              <Shield className="w-4 h-4 text-[#240F05]" />
              <span className="font-headline tracking-[0.15em] text-xs sm:text-sm font-extrabold text-[#240F05]">
                36-HOUR HACKATHON
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#240F05]/70" aria-hidden="true" />
              <span className="font-headline tracking-[0.15em] text-xs sm:text-sm font-extrabold text-[#240F05]">
                ₹1,00,000+ PRIZE POOL
              </span>
              <span className="text-[#240F05]/75 font-bold mx-1">◆</span>
            </span>
          </InfiniteRibbon>
        </div>

        {/* Ribbon 2: Deep Royal Espresso with Warm Saffron-Gold Accents */}
        <div className="-mx-12 w-[calc(100%+6rem)] sm:-mx-24 sm:w-[calc(100%+12rem)] relative z-20">
          <InfiniteRibbon
            duration={54}
            repeat={6}
            reverse={true}
            rotation={1.5}
            className="bg-gradient-to-r from-[#240F05] via-[#3D1A09] to-[#240F05] py-2.5 sm:py-3 text-[#FFF3D6] shadow-xl border-y-2 border-[#E5A93B]/75"
          >
            <span className="inline-flex items-center gap-4 sm:gap-5 uppercase">
              <span className="font-headline font-extrabold tracking-[0.16em] text-[11px] sm:text-xs bg-gradient-to-r from-[#E8761E] to-[#F2B84B] text-[#1A0B04] border border-[#FFF3D1]/50 px-3 py-0.5 rounded-full shadow-sm">
                REGISTRATIONS ARE LIVE SOON
              </span>
              <Flame className="w-4 h-4 text-[#F2B84B]" />
              <span className="font-display text-sm sm:text-base tracking-[0.18em] font-black text-[#F2B84B] drop-shadow">
                CHAKRAVYUH 2.0
              </span>
              <Swords className="w-4 h-4 text-[#E8761E]" />
              <span className="font-headline tracking-[0.15em] text-xs sm:text-sm font-bold text-[#FFF3D6]">
                GITA AUTONOMOUS COLLEGE · BPUT
              </span>
              <Zap className="w-4 h-4 text-[#F2B84B]" />
              <span className="font-headline tracking-[0.15em] text-xs sm:text-sm font-bold text-[#FFF3D6]">
                36-HOUR HACKATHON · 7 GATES
              </span>
              <span className="text-[#F2B84B] font-bold mx-1">◆</span>
            </span>
          </InfiniteRibbon>
        </div>
      </div>
    </section>
  );
};
