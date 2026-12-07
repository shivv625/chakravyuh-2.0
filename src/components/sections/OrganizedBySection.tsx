'use client';

import React from 'react';
import Image from 'next/image';

export const OrganizedBySection: React.FC = () => {
  return (
    <section
      id="organized-by"
      aria-label="Organized By and Collaboration"
      className="relative py-10 md:py-12 bg-gradient-to-b from-[#251107] via-[#1a0b04] to-[#140702] border-t-2 border-gold-rich overflow-hidden"
    >
      {/* Subtle Ambient Kurukshetra Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(242,184,75,0.12)_0%,transparent_70%)]"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Compact Eyebrow Header */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-10 bg-gold-rich/60" />
          <span className="font-label text-[11px] uppercase tracking-[0.24em] text-gold-highlight font-bold text-center">
            Institutional Patronage
          </span>
          <span className="h-px w-10 bg-gold-rich/60" />
        </div>

        {/* Compact Two-Card Institutional Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {/* Organized By — GITA Autonomous College */}
          <div className="group flex items-center gap-4 rounded-xl bg-gradient-to-br from-[#2f160a]/95 to-[#180a03]/95 border border-gold-rich/55 hover:border-gold-highlight px-5 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-300">
            <div className="relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-white p-1.5 border-2 border-gold-highlight/80 shadow-[0_0_16px_rgba(242,184,75,0.22)] shrink-0 overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/assets/gita_college_logo.jpg"
                alt="GITA Autonomous College, Bhubaneswar Logo"
                fill
                sizes="74px"
                className="object-contain p-1"
              />
            </div>

            <div className="min-w-0">
              <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold-highlight font-bold block">
                Organized By
              </span>
              <h3 className="mt-1 font-headline text-base sm:text-lg font-extrabold text-cream-parchment leading-snug">
                GITA Autonomous College
              </h3>
              <p className="mt-0.5 font-body text-xs sm:text-sm text-cream-parchment/75">
                Bhubaneswar, Odisha
              </p>
            </div>
          </div>

          {/* In Collaboration With — IIC Cell, GITA */}
          <div className="group flex items-center gap-4 rounded-xl bg-gradient-to-br from-[#2f160a]/95 to-[#180a03]/95 border border-gold-rich/55 hover:border-gold-highlight px-5 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-300">
            <div className="relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-white p-1 border-2 border-gold-highlight/80 shadow-[0_0_16px_rgba(242,184,75,0.22)] shrink-0 overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/assets/iic_gita_logo.png"
                alt="Institution's Innovation Council (IIC Cell, GITA) Logo"
                fill
                sizes="74px"
                className="object-contain p-0.5"
              />
            </div>

            <div className="min-w-0">
              <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold-highlight font-bold block">
                In Collaboration With
              </span>
              <h3 className="mt-1 font-headline text-base sm:text-lg font-extrabold text-cream-parchment leading-snug">
                IIC Cell, GITA
              </h3>
              <p className="mt-0.5 font-body text-xs sm:text-sm text-cream-parchment/75">
                Institution&apos;s Innovation Council (MoE Initiative)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganizedBySection;
