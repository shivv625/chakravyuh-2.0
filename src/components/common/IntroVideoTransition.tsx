'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface IntroVideoTransitionProps {
  onComplete?: () => void;
  isAudioMuted?: boolean;
  onToggleAudio?: (e?: React.MouseEvent) => void;
}

export const IntroVideoTransition: React.FC<IntroVideoTransitionProps> = ({
  onComplete,
  isAudioMuted,
  onToggleAudio,
}) => {
  const [mounted, setMounted] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [localMuted, setLocalMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitTriggeredRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const effectiveMuted = isAudioMuted !== undefined ? isAudioMuted : localMuted;

  const triggerExit = useCallback(() => {
    if (exitTriggeredRef.current) return;
    exitTriggeredRef.current = true;
    setExiting(true);

    if (onCompleteRef.current) {
      onCompleteRef.current();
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
            onCompleteRef.current();
          }
          return;
        }
      }
    } catch {
      // Ignore URL parsing issues
    }

    // Safety timeout: 8s video. Transition automatically after 11s if not already ended.
    const safetyTimer = setTimeout(() => {
      if (!exitTriggeredRef.current) {
        triggerExit();
      }
    }, 11000);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Video playback fallback
        });
      }
    }

    return () => clearTimeout(safetyTimer);
  }, [triggerExit]);

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const { currentTime, duration } = videoRef.current;
    if (duration > 0) {
      setProgress((currentTime / duration) * 100);
    }
  };

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleAudio) {
      onToggleAudio(e);
      return;
    }
    if (!videoRef.current) return;
    const newMuted = !videoRef.current.muted;
    videoRef.current.muted = newMuted;
    setLocalMuted(newMuted);
  };

  if (!mounted) return null;

  return (
    <div
      aria-label="Welcome intro video - click anywhere to enter"
      onClick={triggerExit}
      className={`fixed inset-0 z-[100] w-screen h-screen overflow-hidden bg-black transition-all duration-700 ease-out select-none cursor-pointer ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'
      }`}
    >
      {/* 1. True Edge-to-Edge Fullscreen Video (visuals; soundtrack handled continuously by SiteAudioPlayer) */}
      <video
        ref={videoRef}
        src="/assets/chakravyuh_intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={triggerExit}
        onError={triggerExit}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* 2. Ambient Kurukshetra Cinematic Vignette Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50"
      />

      {/* 3. Golden Sunburst Flash on Exit Transition */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-radial from-gold-highlight/50 via-saffron/25 to-transparent transition-opacity duration-700 ${
          exiting ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 4. Top Floating Bar (Branding + Audio Controls) */}
      <div className="absolute top-5 inset-x-0 z-20 flex items-center justify-between px-5 sm:px-8 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark-chocolate/90 border border-gold-rich/80 shadow-lg backdrop-blur-md">
          <span className="font-label text-xs uppercase tracking-widest text-gold-highlight font-bold">
            CHAKRAVYUH 2.0 · ARENA KICKOFF
          </span>
        </div>

        <button
          type="button"
          data-audio-toggle="true"
          onClick={handleToggleSound}
          aria-label={effectiveMuted ? 'Unmute audio' : 'Mute audio'}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-chocolate/90 hover:bg-bronze-brown border border-gold-rich/80 text-gold-highlight backdrop-blur-md transition-all shadow-lg group cursor-pointer"
        >
          {effectiveMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-gold-highlight group-hover:scale-110 transition-transform" />
              <span className="font-label text-xs uppercase text-cream-parchment font-semibold hidden sm:inline">
                Unmute
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-gold-highlight group-hover:scale-110 transition-transform" />
              <span className="font-label text-xs uppercase text-gold-highlight font-semibold hidden sm:inline">
                Sound On
              </span>
            </>
          )}
        </button>
      </div>

      {/* 5. Bottom Navigation Bar */}
      <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-between px-5 sm:px-8 pointer-events-none">
        <span className="font-label text-cream-parchment/80 uppercase tracking-widest text-xs font-semibold drop-shadow-md hidden sm:inline">
          GITA Autonomous College · BPUT Odisha
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerExit();
          }}
          className="pointer-events-auto ml-auto inline-flex items-center gap-2.5 px-6 py-2.5 bg-dark-chocolate/95 hover:bg-gold-highlight hover:text-dark-chocolate text-gold-highlight border-2 border-gold-rich ribbon-pill font-label text-xs sm:text-sm uppercase tracking-widest font-bold shadow-2xl transition-all duration-300 cursor-pointer backdrop-blur-md hover:scale-105 active:scale-95"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 6. Glowing Gold Edge Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/80 z-30 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-saffron via-gold-highlight to-gold-rich transition-all duration-150 ease-linear shadow-[0_0_10px_#F2B84B]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
