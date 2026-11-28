'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Clock,
  Trophy,
  MapPin,
  Users,
  Shield,
  ArrowRight,
  MessageCircle,
  Mail,
  Flame,
} from 'lucide-react';
import { CustomCursor } from '@/components/common/CustomCursor';
import { SITE_CONFIG } from '@/content/site';

export default function ComingSoonPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#1A0B04] text-cream-parchment flex flex-col justify-between selection:bg-gold-highlight selection:text-dark-chocolate overflow-x-hidden font-body">
      {/* 1. Custom Gold Cursor */}
      <CustomCursor />

      {/* 2. Atmospheric Kurukshetra Battlefield Background Artwork */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="/assets/hero_kurukshetra_chariot.jpg"
          alt="Ancient Kurukshetra battlefield with golden dust and war chariots"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-1000"
        />
        {/* Dark Vignette & Radiant Golden Haze */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#140803]/90 via-[#1C0D05]/85 to-[#0F0502]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(242,184,75,0.15)_0%,rgba(217,150,31,0.05)_50%,transparent_75%)]" />
      </div>

      {/* 3. Top Navigation & Identity Bar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between border-b border-gold-rich/30">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-gold-highlight/80 shadow-[0_0_15px_rgba(242,184,75,0.4)] bg-dark-chocolate flex items-center justify-center shrink-0">
            <Image
              src="/assets/chakravyuh_logo.png"
              alt="Chakravyuh Emblem"
              fill
              sizes="48px"
              className="object-contain p-1"
            />
          </div>
          <div>
            <span className="font-display text-base sm:text-lg text-gold-highlight font-black tracking-wider block leading-tight">
              CHAKRAVYUH 2.0
            </span>
            <span className="font-label text-[10px] sm:text-xs text-cream-parchment/75 uppercase tracking-widest block">
              GITA Autonomous College · BPUT
            </span>
          </div>
        </div>

        {/* Live Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-dark-chocolate/90 border border-gold-rich/70 rounded-full font-label text-[10px] sm:text-xs text-gold-highlight font-bold uppercase tracking-wider shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-highlight" />
          </span>
          <span>Status: Pre-Launch</span>
        </div>
      </header>

      {/* 4. Central Royal Manuscript Announcement Tablet */}
      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 md:py-12 flex flex-col items-center justify-center text-center">
        {/* Sacred Conch / Horn Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-gradient-to-r from-dark-chocolate via-bronze-brown to-dark-chocolate border border-gold-rich text-gold-highlight font-label text-xs sm:text-sm uppercase font-bold tracking-widest shadow-md">
          <Flame className="w-4 h-4 text-saffron animate-pulse" />
          <span>The Ancient Battlefield Awakens</span>
          <Sparkles className="w-4 h-4 text-gold-highlight animate-spin-slow" />
        </div>

        {/* Hero Title */}
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gold-highlight font-black tracking-tight leading-tight uppercase max-w-3xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          Website Going Live Soon
        </h1>

        <p className="font-display text-lg sm:text-xl md:text-2xl text-cream-parchment/95 font-semibold mt-2 mb-4 tracking-wide">
          Chakravyuh 2.0 · National Level 24-Hour Hackathon
        </p>

        {/* Ancient Manuscript Parchment Scroll Card */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-gold-rich/90 bg-[#FAF2DC] text-navy-ink my-4">
          {/* Light Parchment Texture */}
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-90"
            style={{ backgroundImage: "url('/assets/light_parchment_texture.jpg')" }}
          />

          {/* Gentle Radial Scrim */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.4)_0%,rgba(217,150,31,0.08)_65%,rgba(107,58,30,0.18)_100%)] pointer-events-none" />

          {/* Corner Flourishes */}
          <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold-rich/80 pointer-events-none z-20" />
          <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-gold-rich/80 pointer-events-none z-20" />
          <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-gold-rich/80 pointer-events-none z-20" />
          <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-gold-rich/80 pointer-events-none z-20" />

          {/* Top Roller Rod */}
          <div className="relative px-3 pt-2.5 pb-1 flex items-center justify-between z-20">
            <div className="w-3 h-4 rounded-l bg-gradient-to-r from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
            <div className="flex-1 h-3 mx-0.5 rounded-full bg-gradient-to-b from-[#F2B84B] via-[#FFF3D1] to-[#8B4513] border border-[#5C2E0B] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_2px_4px_rgba(0,0,0,0.3)] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-gold-shimmer" />
            </div>
            <div className="w-3 h-4 rounded-r bg-gradient-to-l from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
          </div>

          {/* Card Inner Content */}
          <div className="relative z-10 p-5 sm:p-7 md:p-9 flex flex-col items-center gap-5 text-center">
            {/* Royal Battle Directive Heading */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-label text-xs sm:text-sm uppercase text-bronze-brown font-extrabold tracking-widest">
                ❖ Sacred War Directive ❖
              </span>
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl text-dark-chocolate font-black leading-tight">
                Registrations &amp; Full Portal Opening Shortly
              </h2>
            </div>

            <p className="font-body text-sm sm:text-base text-navy-ink font-semibold max-w-xl leading-relaxed text-pretty">
              The sacred Bhojpatra is being inscribed and the arena at{' '}
              <strong className="text-dark-chocolate font-black">GITA Autonomous College</strong> is being prepared.
              Chakravyuh 2.0 brings together <strong className="text-dark-chocolate font-black">500+ student warriors</strong>{' '}
              for 24 non-stop hours of tactical engineering, mentorship, and high-stakes problem solving.
            </p>

            {/* Quick Strategic Highlights Bento Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl pt-2">
              <div className="bg-cream-parchment/95 border-2 border-gold-rich/60 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center shadow-xs">
                <Clock className="w-5 h-5 text-burnt-orange mb-1" />
                <span className="font-headline text-base sm:text-lg text-dark-chocolate font-black">24 Hours</span>
                <span className="font-label text-[10px] sm:text-xs text-navy-ink font-bold uppercase">Non-Stop Arena</span>
              </div>

              <div className="bg-cream-parchment/95 border-2 border-gold-rich/60 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center shadow-xs">
                <Trophy className="w-5 h-5 text-gold-rich mb-1" />
                <span className="font-headline text-base sm:text-lg text-dark-chocolate font-black">{SITE_CONFIG.METRICS.PRIZE_POOL_TOTAL}</span>
                <span className="font-label text-[10px] sm:text-xs text-navy-ink font-bold uppercase">Grand Treasury</span>
              </div>

              <div className="bg-cream-parchment/95 border-2 border-gold-rich/60 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center shadow-xs">
                <Users className="w-5 h-5 text-peacock-green mb-1" />
                <span className="font-headline text-base sm:text-lg text-dark-chocolate font-black">3–5 Members</span>
                <span className="font-label text-[10px] sm:text-xs text-navy-ink font-bold uppercase">Per Squad</span>
              </div>

              <div className="bg-cream-parchment/95 border-2 border-gold-rich/60 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center shadow-xs">
                <MapPin className="w-5 h-5 text-krishna-blue mb-1" />
                <span className="font-headline text-base sm:text-lg text-dark-chocolate font-black">GITA, BBSR</span>
                <span className="font-label text-[10px] sm:text-xs text-navy-ink font-bold uppercase">On-Campus Arena</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
              {/* WhatsApp War Room Link */}
              <a
                href={SITE_CONFIG.COMMUNITIES.WHATSAPP_JOIN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gold-highlight via-gold-rich to-gold-highlight text-dark-chocolate hover:brightness-105 font-headline text-xs sm:text-sm uppercase font-black tracking-wider rounded-lg border-2 border-gold-rich shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-dark-chocolate" />
                <span>Join Official War Room (WhatsApp)</span>
                <ArrowRight className="w-4 h-4 text-dark-chocolate" />
              </a>

              {/* Contact Email Link */}
              <a
                href={`mailto:${SITE_CONFIG.CONTACT.EMAIL}?subject=Inquiry%20Chakravyuh%202.0`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-dark-chocolate text-gold-highlight border-2 border-gold-rich/80 rounded-lg font-headline text-xs sm:text-sm uppercase tracking-wider font-extrabold hover:bg-bronze-brown hover:border-gold-highlight hover:text-cream-parchment hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Mail className="w-4 h-4 text-gold-highlight" />
                <span>Contact Commanders</span>
              </a>
            </div>
          </div>

          {/* Bottom Roller Rod */}
          <div className="relative px-3 pb-2.5 pt-1 flex items-center justify-between z-20">
            <div className="w-3 h-4 rounded-l bg-gradient-to-r from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
            <div className="flex-1 h-3 mx-0.5 rounded-full bg-gradient-to-b from-[#F2B84B] via-[#FFF3D1] to-[#8B4513] border border-[#5C2E0B] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_2px_4px_rgba(0,0,0,0.3)] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </div>
            <div className="w-3 h-4 rounded-r bg-gradient-to-l from-[#8B4513] via-[#D9961F] to-[#F2B84B] border border-dark-chocolate/50 shadow-xs shrink-0" />
          </div>
        </div>
      </main>

      {/* 5. Footer & Discreet Internal Portal Preview Link */}
      <footer className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gold-rich/30 text-xs text-cream-parchment/75">
        <p className="font-body">
          © 2026 Chakravyuh 2.0 · GITA Autonomous College, Bhubaneswar. All rights reserved.
        </p>

        {/* Discreet Internal Preview Link for Organizers & Development Team */}
        <div className="flex items-center gap-4">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-chocolate/70 hover:bg-dark-chocolate text-gold-highlight/80 hover:text-gold-highlight border border-gold-rich/40 hover:border-gold-highlight rounded-md font-mono text-[11px] transition-all shadow-xs"
            title="Internal Preview of the Full Chakravyuh Portal"
          >
            <Shield className="w-3.5 h-3.5 text-gold-highlight" />
            <span>Enter War Portal (Preview)</span>
            <ArrowRight className="w-3 h-3 text-gold-highlight" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
