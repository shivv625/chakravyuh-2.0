'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface IntroVideoTransitionProps {
  onComplete?: (triggeredByUser?: boolean) => void;
}

export const IntroVideoTransition: React.FC<IntroVideoTransitionProps> = ({
  onComplete,
}) => {
  const [mounted, setMounted] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const userMutedRef = useRef(false);
  const exitTriggeredRef = useRef(false);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const triggerExit = useCallback((triggeredByUser = false) => {
    if (exitTriggeredRef.current) return;
    exitTriggeredRef.current = true;
    setExiting(true);

    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.pause();
    }

    if (onCompleteRef.current) {
      onCompleteRef.current(triggeredByUser);
    }

    setTimeout(() => {
      setMounted(false);
    }, 700);
  }, []);

  useEffect(() => {
    // Only skip intro when returning directly from Razorpay checkout (?registration=success)
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        if (params.get('registration') === 'success') {
          setMounted(false);
          if (onCompleteRef.current) {
            onCompleteRef.current(false);
          }
          return;
        }
      }
    } catch {
      // Ignore URL parsing issues
    }

    // Initial fallback safety timer until metadata reports exact video duration
    safetyTimerRef.current = setTimeout(() => {
      if (!exitTriggeredRef.current) {
        triggerExit(false);
      }
    }, 15000);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.volume = 0.85;
      videoEl.muted = false;

      // Attempt unmuted playback first using the video's embedded audio track
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsMuted(false);
          })
          .catch(() => {
            // Browser blocked unmuted autoplay on fresh load; fall back to muted playback so video starts cleanly
            if (videoEl) {
              videoEl.muted = true;
              setIsMuted(true);
              videoEl.play().catch(() => {});
            }
          });
      }
    }

    return () => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
    };
  }, [triggerExit]);

  const handleLoadedMetadata = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !Number.isFinite(videoEl.duration) || videoEl.duration <= 0) return;

    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
    }
    safetyTimerRef.current = setTimeout(() => {
      if (!exitTriggeredRef.current) {
        triggerExit(false);
      }
    }, Math.ceil((videoEl.duration + 2.5) * 1000));
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current || !progressBarRef.current) return;
    const { currentTime, duration } = videoRef.current;
    if (duration > 0) {
      progressBarRef.current.style.width = `${(currentTime / duration) * 100}%`;
    }
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.muted) {
      userMutedRef.current = false;
      videoEl.muted = false;
      videoEl.volume = 0.85;
      setIsMuted(false);
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    } else {
      userMutedRef.current = true;
      videoEl.muted = true;
      setIsMuted(true);
    }
  };

  if (!mounted) return null;

  return (
    <div
      aria-label="Welcome intro video - click anywhere to enter"
      onClick={() => triggerExit(true)}
      className={`fixed inset-0 z-[100] w-screen h-[100dvh] md:h-screen overflow-hidden bg-[#120703] md:bg-black transition-all duration-700 ease-out select-none cursor-pointer max-md:flex max-md:flex-col max-md:items-center max-md:justify-center ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'
      }`}
    >
      {/* Mobile-only ambient golden Kurukshetra glow behind the widescreen video stage */}
      <div
        aria-hidden="true"
        className="md:hidden pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(242,184,75,0.22)_0%,rgba(217,150,31,0.06)_52%,rgba(10,4,1,0.95)_85%)]"
      />

      {/* Mobile-only Upper Arena Crest above 16:9 video */}
      <div className="md:hidden relative z-10 w-full px-5 pt-20 pb-4 flex flex-col items-center text-center gap-1.5 pointer-events-none">
        <span className="font-label text-[10px] uppercase tracking-[0.26em] text-gold-highlight/90 font-bold">
          ✦ The Ancient Battlefield Awakens ✦
        </span>
        <p className="font-display text-lg text-cream-parchment font-black tracking-wide uppercase drop-shadow">
          Chakravyuh 2.0
        </p>
      </div>

      {/* 1. Single Video Element: Full 16:9 widescreen showcase on mobile (no side cropping), edge-to-edge on desktop */}
      <div className="relative z-10 w-full max-md:aspect-video max-md:border-y max-md:border-gold-rich/65 max-md:shadow-[0_0_45px_rgba(242,184,75,0.28)] max-md:bg-black md:absolute md:inset-0 md:w-full md:h-full">
        <video
          ref={videoRef}
          src="/assets/chakravyuh_intro.mp4"
          autoPlay
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => triggerExit(false)}
          onError={() => triggerExit(false)}
          className="w-full h-full object-contain md:absolute md:inset-0 md:object-cover"
        />
      </div>

      {/* Mobile-only Lower Invitation Cue below 16:9 video */}
      <div className="md:hidden relative z-10 w-full px-6 pt-5 pb-20 flex flex-col items-center text-center gap-2 pointer-events-none">
        <span className="font-label text-[11px] uppercase tracking-[0.18em] text-gold-highlight font-bold">
          National Level 36-Hour Hackathon
        </span>
        <span className="font-body text-xs text-cream-parchment/75">
          GITA Autonomous College · Tap anywhere to enter
        </span>
      </div>

      {/* 2. Ambient Kurukshetra Cinematic Vignette Overlay (Desktop edge-to-edge polish) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50"
      />

      {/* 3. Golden Sunburst Flash on Exit Transition */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-gradient-radial from-gold-highlight/50 via-saffron/25 to-transparent transition-opacity duration-700 ${
          exiting ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 4. Top Floating Bar (Branding + Video Audio Controls) */}
      <div className="absolute top-4 sm:top-5 inset-x-0 z-20 flex items-center justify-between gap-2 px-4 sm:px-8 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-dark-chocolate/95 border border-gold-rich/80 shadow-lg">
          <span className="font-label text-[10px] sm:text-xs uppercase tracking-widest text-gold-highlight font-bold">
            CHAKRAVYUH 2.0 · ARENA KICKOFF
          </span>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-dark-chocolate/95 hover:bg-bronze-brown border border-gold-rich/80 text-gold-highlight transition-all shadow-lg group cursor-pointer shrink-0"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-gold-highlight group-hover:scale-110 transition-transform" />
              <span className="font-label text-[11px] sm:text-xs uppercase text-cream-parchment font-semibold">
                Unmute
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-gold-highlight group-hover:scale-110 transition-transform" />
              <span className="font-label text-[11px] sm:text-xs uppercase text-gold-highlight font-semibold">
                Sound On
              </span>
            </>
          )}
        </button>
      </div>

      {/* 5. Bottom Navigation Bar */}
      <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-between px-4 sm:px-8 pointer-events-none">
        <span className="font-label text-cream-parchment/80 uppercase tracking-widest text-xs font-semibold drop-shadow-md hidden sm:inline">
          GITA Autonomous College · BPUT Odisha
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerExit(true);
          }}
          className="pointer-events-auto ml-auto inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 bg-dark-chocolate/95 hover:bg-gold-highlight hover:text-dark-chocolate text-gold-highlight border-2 border-gold-rich ribbon-pill font-label text-xs sm:text-sm uppercase tracking-widest font-bold shadow-2xl transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 6. Glowing Gold Edge Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/80 z-30 overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-saffron via-gold-highlight to-gold-rich transition-all duration-150 ease-linear shadow-[0_0_10px_#F2B84B]"
          style={{ width: '0%' }}
        />
      </div>
    </div>
  );
};
