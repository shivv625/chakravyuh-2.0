'use client';

import React from 'react';
import { TiltedGridHero, TiltedGridImage } from '@/components/ui/tilted-grid-hero';
import { Trophy, Users, Clock, Award, History } from 'lucide-react';

const CHAKRAVYUH_1_IMAGES: TiltedGridImage[] = [
  {
    src: '/assets/glimpse/glimpse_1.jpg',
    alt: 'Mentors, faculty evaluators, and engineering teams reviewing hardware prototype circuits at Chakravyuh 1.0',
  },
  {
    src: '/assets/glimpse/glimpse_2.jpg',
    alt: 'Packed hackathon hall with student teams coding overnight under Chakravyuh 1.0 organizing leadership',
  },
  {
    src: '/assets/glimpse/glimpse_3.jpg',
    alt: 'Grand organizing committee, conveners, student leads, and dignitaries outside GITA Autonomous College',
  },
  {
    src: '/assets/glimpse/glimpse_4.jpg',
    alt: 'Inspirational keynote address by patron and academic leaders at the Chakravyuh 1.0 inauguration podium',
  },
  {
    src: '/assets/glimpse/glimpse_5.jpg',
    alt: 'Champion participants posing with the iconic Chakravyuh 1.0 veena trophy and All India National Hackathon banner',
  },
  {
    src: '/assets/glimpse/glimpse_6.jpg',
    alt: 'High-intensity team collaboration across laptops during the 24-hour sprint at Chakravyuh 1.0',
  },
  {
    src: '/assets/glimpse/glimpse_7.jpg',
    alt: 'Distinguished university guests and college leadership arriving for the Chakravyuh 1.0 opening ceremony',
  },
  {
    src: '/assets/glimpse/glimpse_8.jpg',
    alt: 'Dignitaries on dais during inaugural ceremonial lamp lighting for the national hackathon',
  },
];

export const GlimpseSection: React.FC = () => {
  return (
    <section
      id="glimpse"
      aria-label="Chakravyuh 1.0 Glimpse"
      className="relative py-14 md:py-20 bg-cream-parchment overflow-hidden border-t-2 border-gold-rich"
    >
      {/* Subtle radial ambient background light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-radial from-gold-highlight/10 via-transparent to-transparent opacity-80"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-chocolate/90 border border-gold-rich/70 text-gold-highlight mb-3.5 shadow-sm">
            <History className="w-4 h-4 text-gold-highlight" />
            <span className="font-label text-xs uppercase tracking-widest font-bold">
              Previous Edition · 2024
            </span>
          </div>

          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-chocolate tracking-tight uppercase">
            Chakravyuh 1.0 Glimpse
          </h2>

          <p className="mt-3 font-body text-sm sm:text-base md:text-lg text-bronze-brown leading-relaxed max-w-2xl mx-auto font-normal">
            Relive the energy from the first edition of Chakravyuh at GITA Autonomous College — 24 hours of intense problem-solving, innovative hardware and software prototypes, expert mentorship, and groundbreaking student projects.
          </p>
        </div>

        {/* 3D Cylindrical Curved Stream (TiltedGridHero) - Classic Unified Showcase Layout */}
        <div className="relative rounded-2xl sm:rounded-3xl border-2 border-gold-rich/60 shadow-2xl overflow-hidden bg-gradient-to-b from-[#200e06] via-[#140803] to-[#0a0401]">
          {/* Top/Corner Decorative Kurukshetra Gold Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-gold-highlight/20 rounded-full blur-3xl z-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 bg-saffron/20 rounded-full blur-3xl z-0"
          />

          <TiltedGridHero
            images={CHAKRAVYUH_1_IMAGES}
            speed={4.4}
            tileHeight={44}
            axis={42}
            aspectRatio={16 / 9}
            gap={10}
            curve={75}
            fade={10}
            className="h-[560px] sm:h-[640px] md:h-[700px] w-full"
          >
            {/* Unified Overlay Elements: Top Tag & Bottom Highlights */}
            <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-7 md:p-8 pointer-events-none text-center">
              {/* Top Banner Tag: Chakravyuh 1.0 */}
              <div className="flex justify-center">
                <div className="pointer-events-auto inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-dark-chocolate/90 border border-gold-highlight/70 backdrop-blur-md shadow-[0_4px_18px_rgba(0,0,0,0.5)]">
                  <span className="w-2 h-2 rounded-full bg-gold-highlight" />
                  <span className="font-label text-xs uppercase tracking-[0.2em] text-gold-highlight font-bold">
                    Chakravyuh 1.0 · Legacy Highlights
                  </span>
                </div>
              </div>

              {/* Bottom Highlights: 4 Framed Kurukshetra Stat Plaques */}
              <div className="pointer-events-auto max-w-5xl mx-auto w-full">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  {/* Stat 1: Duration */}
                  <div className="group relative rounded-xl bg-gradient-to-b from-[#2B1408]/95 to-[#150803]/95 border border-gold-rich/65 hover:border-gold-highlight px-3.5 py-3 sm:px-4 sm:py-3.5 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 text-left overflow-hidden">
                    <span className="w-10 h-10 rounded-full bg-dark-chocolate border border-gold-highlight/70 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gold-highlight" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-lg sm:text-2xl font-black text-gold-highlight tabular-nums leading-none block">
                        24 Hours
                      </span>
                      <span className="font-label text-[10px] sm:text-[11px] text-cream-parchment/85 uppercase tracking-wider font-bold mt-1 block truncate">
                        Non-Stop Sprint
                      </span>
                    </div>
                  </div>

                  {/* Stat 2: Participants */}
                  <div className="group relative rounded-xl bg-gradient-to-b from-[#2B1408]/95 to-[#150803]/95 border border-gold-rich/65 hover:border-gold-highlight px-3.5 py-3 sm:px-4 sm:py-3.5 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 text-left overflow-hidden">
                    <span className="w-10 h-10 rounded-full bg-dark-chocolate border border-gold-highlight/70 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-gold-highlight" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-lg sm:text-2xl font-black text-gold-highlight tabular-nums leading-none block">
                        800+
                      </span>
                      <span className="font-label text-[10px] sm:text-[11px] text-cream-parchment/85 uppercase tracking-wider font-bold mt-1 block truncate">
                        Participants
                      </span>
                    </div>
                  </div>

                  {/* Stat 3: Teams */}
                  <div className="group relative rounded-xl bg-gradient-to-b from-[#2B1408]/95 to-[#150803]/95 border border-gold-rich/65 hover:border-gold-highlight px-3.5 py-3 sm:px-4 sm:py-3.5 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 text-left overflow-hidden">
                    <span className="w-10 h-10 rounded-full bg-dark-chocolate border border-gold-highlight/70 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-gold-highlight" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-lg sm:text-2xl font-black text-gold-highlight tabular-nums leading-none block">
                        160+
                      </span>
                      <span className="font-label text-[10px] sm:text-[11px] text-cream-parchment/85 uppercase tracking-wider font-bold mt-1 block truncate">
                        Teams Competed
                      </span>
                    </div>
                  </div>

                  {/* Stat 4: Prize Pool (Featured Treasury Plaque) */}
                  <div className="group relative rounded-xl bg-gradient-to-b from-[#3A1B0A]/95 to-[#1B0A04]/95 border-2 border-gold-highlight/85 px-3.5 py-3 sm:px-4 sm:py-3.5 backdrop-blur-md shadow-[0_10px_30px_rgba(242,184,75,0.2)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 text-left overflow-hidden">
                    <span className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-highlight to-saffron border border-[#FFF3D1] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-dark-chocolate" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-lg sm:text-2xl font-black text-gold-highlight tabular-nums leading-none block">
                        ₹1,00,000
                      </span>
                      <span className="font-label text-[10px] sm:text-[11px] text-cream-parchment/95 uppercase tracking-wider font-bold mt-1 block truncate">
                        Prize Pool Awarded
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltedGridHero>
        </div>
      </div>
    </section>
  );
};

export default GlimpseSection;
