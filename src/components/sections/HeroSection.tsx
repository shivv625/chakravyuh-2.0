'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '@/content/site';
import { Countdown } from '@/components/common/Countdown';
import { RibbonButton } from '@/components/common/RibbonButton';
import { ChakraWatermark } from '@/components/common/ChakraWatermark';
import { useSiteAudioContext } from '@/components/common/SiteAudioContext';
import { ChevronDown, X } from 'lucide-react';

interface HeroSectionProps {
  onRegisterClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const centerpieceRef = useRef<HTMLDivElement | null>(null);
  const chakraRef = useRef<HTMLDivElement | null>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(true);
  const [showOfferPopup, setShowOfferPopup] = useState(false);
  const { introCompleted } = useSiteAudioContext();

  // Mouse position state stored in mutable refs for zero-lag 120Hz/60Hz physics lerp
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });

  // Parallax mouse tracker on desktop
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Normalized coordinates from -1.0 to +1.0 relative to viewport center
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      mouseTargetRef.current = { x, y };
    };

    const handleMouseLeave = () => {
      // Gracefully glide back to center equilibrium
      mouseTargetRef.current = { x: 0, y: 0 };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // IntersectionObserver to pause particle canvas and 3D transforms when off-screen
  useEffect(() => {
    if (!heroRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Trigger celebratory New Year 50% OFF pop-up & sparkle burst once intro completes
  useEffect(() => {
    if (!introCompleted) return;
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem('ckv2_ny_offer_dismissed') === '1';
    } catch {
      // Ignore storage access restrictions
    }
    if (!dismissed) {
      const timer = window.setTimeout(() => {
        setShowOfferPopup(true);
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        let alreadyPopped = false;
        try {
          alreadyPopped = sessionStorage.getItem('ckv2_ny_confetti_popped') === '1';
        } catch {
          // Ignore
        }
        if (!prefersReducedMotion && !alreadyPopped) {
          try {
            sessionStorage.setItem('ckv2_ny_confetti_popped', '1');
            confetti({
              particleCount: 65,
              spread: 70,
              origin: { x: 0.5, y: 0.42 },
              colors: ['#F2B84B', '#D9961F', '#E8761E', '#FFF6E3'],
            });
          } catch {
            // Ignore confetti failures
          }
        }
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, [introCompleted]);

  const dismissOfferPopup = () => {
    setShowOfferPopup(false);
    try {
      sessionStorage.setItem('ckv2_ny_offer_dismissed', '1');
    } catch {
      // Ignore
    }
  };

  // Unified 60-120fps render loop: Gold dust particles + Immersive 3D Parallax Camera
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle setup
    const particleCount = 42;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.6 - 0.2, // Drifts gently upwards
      opacity: Math.random() * 0.6 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    }));

    const render = () => {
      if (!isSectionVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // 1. Organic Physics Spring-Lerp for Immersive 3D Camera
      if (!prefersReducedMotion && !isTouch) {
        const lerpSpeed = 0.055;
        const cur = mouseCurrentRef.current;
        const target = mouseTargetRef.current;

        cur.x += (target.x - cur.x) * lerpSpeed;
        cur.y += (target.y - cur.y) * lerpSpeed;

        // A. 3D Backdrop Artwork Transform (Deep Tilt, Pan & Horizon Pitch)
        if (backdropRef.current) {
          const moveX = cur.x * 24; // ±24px pan
          const moveY = cur.y * 16; // ±16px pan
          const rotY = cur.x * 5.2; // ±5.2deg yaw
          const rotX = -cur.y * 3.8; // ±3.8deg pitch
          backdropRef.current.style.transform = `scale(1.12) translate3d(${moveX}px, ${moveY}px, -20px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        }

        // B. Dynamic 3D Sunbeam Glare Reflection
        if (glareRef.current) {
          const glareX = 50 + cur.x * 26;
          const glareY = 40 + cur.y * 22;
          glareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 248, 230, 0.38) 0%, rgba(242, 184, 75, 0.14) 38%, transparent 72%)`;
        }

        // C. Centerpiece Counter-Parallax (2D/translate3d without preserve-3d hit-test issues)
        if (centerpieceRef.current) {
          const cMoveX = -cur.x * 10;
          const cMoveY = -cur.y * 8;
          centerpieceRef.current.style.transform = `translate3d(${cMoveX}px, ${cMoveY}px, 0)`;
        }

        // D. Prize Pool Chakra Halo (Anchored concentric to crest)
        if (chakraRef.current) {
          chakraRef.current.style.transform = 'translate3d(-50%, -50%, 0)';
        }
      }

      // 2. Render Gold Dust Particles
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += Math.sin(Date.now() * p.pulseSpeed) * 0.01;

        // Wrap around
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 184, 75, ${Math.max(0.1, Math.min(0.8, p.opacity))})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(217, 150, 31, 0.8)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isSectionVisible]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] sm:min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden overflow-x-clip sunburst-bg select-none"
      style={{ perspective: '1200px' }}
    >
      {/* 1. Backdrop Artwork Layer with Immersive 3D Tilt & Pan */}
      <div
        ref={backdropRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{
          transform: 'scale(1.12) translate3d(0, 0, -20px)',
          transformOrigin: 'center center',
          transformStyle: 'preserve-3d',
        }}
      >
        <Image
          src="/assets/hero_kurukshetra_chariot.jpg"
          alt="Krishna and Arjuna on the chariot at Kurukshetra during golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* 2. Light Atmospheric Scrim */}
      <div className="absolute inset-0 hero-light-scrim pointer-events-none" />

      {/* 3. Dynamic 3D Sunbeam Glare Reflection */}
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none z-[4] mix-blend-screen transition-opacity duration-500"
        aria-hidden="true"
      />

      {/* 4. Floating Gold Dust Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* 5. Centerpiece Logo, Headline, Prize Crest & Countdown (with subtle 3D depth) */}
      <div
        ref={centerpieceRef}
        className="relative z-30 max-w-5xl mx-auto px-4 md:px-6 py-4 sm:py-6 text-center flex flex-col items-center gap-3 sm:gap-4 will-change-transform"
      >
        {/* Eyebrow Ribbon */}
        <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-1.5 bg-dark-chocolate text-gold-highlight border border-gold-rich ribbon-pill">
          <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest font-bold">
            {SITE_CONFIG.SUBTITLE}
          </span>
        </div>

        {/* Big Brand & Headline */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-headline-md md:text-headline-lg text-dark-chocolate tracking-widest uppercase">
            CHAKRAVYUH <span className="text-krishna-blue">2.0</span>
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gold-highlight epic-text-shadow uppercase text-balance leading-none">
            {SITE_CONFIG.TAGLINE}
          </h1>
          {/* Institutional Sub-title */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mt-1 max-w-2xl px-2">
            <span className="w-6 sm:w-10 h-px bg-gradient-to-r from-transparent to-gold-rich/70" />
            <p className="font-headline text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.22em] text-dark-chocolate drop-shadow-xs text-balance text-center">
              Gandhi Institute For Technological Advancement, BBSR
            </p>
            <span className="w-6 sm:w-10 h-px bg-gradient-to-l from-transparent to-gold-rich/70" />
          </div>
        </div>

        {/* Prize Pool Crest with Rotating Chakra Halo (Aligned Right in the Middle of Prize Pool) */}
        <div className="relative w-full max-w-sm sm:max-w-md mx-auto my-1 flex items-center justify-center">
          {/* Rotating Chakra centered right in the middle of the Prize Pool Image */}
          <div
            ref={chakraRef}
            className="absolute top-1/2 left-1/2 pointer-events-none -z-10 flex items-center justify-center will-change-transform"
            style={{
              transform: 'translate3d(-50%, -50%, 0)',
            }}
          >
            <ChakraWatermark size="lg" opacity="opacity-45" />
          </div>

          <Image
            src="/assets/prize_pool_crest.png"
            alt={`Prize Pool ${SITE_CONFIG.METRICS.PRIZE_POOL_DISPLAY}`}
            width={512}
            height={259}
            className="w-full max-w-xs sm:max-w-sm h-auto object-contain drop-shadow-md relative z-10 mx-auto"
            priority
          />
        </div>

        {/* Live Brown Plate Countdown (Registration Deadline) */}
        <Countdown targetDate={SITE_CONFIG.REGISTRATION_DEADLINE} />

        {/* CTAs */}
        <div className="relative z-30 flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-3">
          <RibbonButton
            type="button"
            onClick={onRegisterClick}
            variant="primary"
            size="lg"
            className="shadow-lg !px-6 sm:!px-8 !whitespace-normal max-w-full"
          >
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
              <span>Register Now</span>
              <span className="text-gold-rich/60 font-normal" aria-hidden="true">|</span>
              <span className="line-through opacity-55 text-xs font-normal">₹499</span>
              <span className="text-saffron font-black tracking-[0.14em] text-[11px]">50% OFF</span>
              <span className="font-display font-black text-gold-highlight">₹250</span>
            </span>
          </RibbonButton>
          <RibbonButton
            href="#timeline"
            variant="secondary"
            size="lg"
          >
            View Timeline
          </RibbonButton>
        </div>
      </div>

      {/* Royal New Year Decree Pop-Up anchored cleanly inside Hero */}
      {showOfferPopup && (
        <div
          role="region"
          aria-label="New Year 50% Off Registration Offer"
          className="absolute bottom-20 right-3 sm:bottom-8 sm:right-8 z-40 w-[calc(100vw-2rem)] max-w-[276px] sm:max-w-[310px] animate-seal-unfurl"
        >
          <div className="relative bg-gradient-to-b from-[#2A1307]/95 via-[#200D04]/95 to-[#160802]/95 backdrop-blur-md border border-gold-rich/80 p-4 sm:p-5 shadow-[0_18px_42px_rgba(20,9,3,0.72),inset_0_0_0_1px_rgba(242,184,75,0.2)] text-cream-parchment overflow-hidden animate-gold-shimmer">
            {/* Corner Brass Brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-gold-highlight/70" />
            <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-gold-highlight/70" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-gold-highlight/70" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-gold-highlight/70" />

            <button
              type="button"
              onClick={dismissOfferPopup}
              aria-label="Dismiss New Year offer"
              className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center text-gold-highlight/70 hover:text-gold-highlight transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2 pr-6">
              <span className="w-4 h-px bg-gold-rich/70" />
              <span className="font-label text-[10px] uppercase tracking-[0.22em] text-gold-highlight/90 font-bold">
                New Year Privilege
              </span>
              <span className="w-4 h-px bg-gold-rich/70" />
            </div>

            <h2 className="font-headline text-sm sm:text-base font-bold text-cream-parchment tracking-wide mt-1.5 leading-snug">
              50% Off Registration Fees
            </h2>

            <div className="flex items-baseline gap-2.5 mt-2 pb-2.5 border-b border-gold-rich/30">
              <span className="font-headline text-xs text-cream-parchment/50 line-through">
                ₹499
              </span>
              <span className="font-label text-[10px] uppercase tracking-[0.16em] text-saffron font-black">
                50% OFF
              </span>
              <span className="font-display text-xl font-black text-gold-highlight tracking-wide">
                ₹250
              </span>
              <span className="font-body text-[11px] text-cream-parchment/65 ml-auto">
                ₹263.47 incl. GST
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                dismissOfferPopup();
                onRegisterClick?.();
              }}
              className="mt-3 w-full py-2 px-4 bg-dark-chocolate hover:bg-bronze-brown text-gold-highlight border border-gold-rich/80 ribbon-pill font-label text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Enter Arena · ₹250
            </button>
          </div>
        </div>
      )}

      {/* 6. Bottom Arrow Scroll Indicator */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 md:px-6 flex items-center justify-center">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1 text-dark-chocolate hover:text-saffron transition-colors group"
        >
          <span className="font-label text-label-sm uppercase tracking-widest font-bold">
            Enter Gate I
          </span>
          <ChevronDown className="w-5 h-5 text-dark-chocolate group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};
