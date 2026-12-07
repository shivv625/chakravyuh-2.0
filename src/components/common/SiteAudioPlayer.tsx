'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function useSiteAudio(enabled: boolean) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const userMutedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const tryPlay = useCallback(
    async (forceUnmute = false) => {
      if (!enabled && !forceUnmute) return false;
      const audio = audioRef.current;
      if (!audio) return false;
      if (userMutedRef.current && !forceUnmute) return false;

      try {
        audio.volume = 0.6;
        audio.muted = false;
        if (!audio.paused) {
          setIsMuted(false);
          setIsPlaying(true);
          return true;
        }
        await audio.play();
        setIsMuted(false);
        setIsPlaying(true);
        return true;
      } catch {
        setIsPlaying(false);
        return false;
      }
    },
    [enabled]
  );

  // Start landing page theme as soon as enabled transitions to true (after intro exits)
  useEffect(() => {
    const audio = audioRef.current;
    if (!enabled) {
      if (audio && !audio.paused) {
        audio.pause();
      }
      return;
    }

    tryPlay(false);

    const handleCanPlay = () => {
      if (userMutedRef.current) return;
      if (audio && audio.paused) {
        tryPlay(false);
      }
    };

    const handleUnlockGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-audio-toggle="true"]')) return;
      if (userMutedRef.current) return;
      if (!audio) return;
      if (!audio.paused && !audio.muted) return;
      tryPlay(false);
    };

    if (audio) {
      audio.addEventListener('canplay', handleCanPlay);
      audio.addEventListener('loadeddata', handleCanPlay);
    }
    window.addEventListener('pointerdown', handleUnlockGesture, { capture: true, passive: true });
    window.addEventListener('mousedown', handleUnlockGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', handleUnlockGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleUnlockGesture, { capture: true, passive: true });

    return () => {
      if (audio) {
        audio.removeEventListener('canplay', handleCanPlay);
        audio.removeEventListener('loadeddata', handleCanPlay);
      }
      window.removeEventListener('pointerdown', handleUnlockGesture, { capture: true });
      window.removeEventListener('mousedown', handleUnlockGesture, { capture: true });
      window.removeEventListener('touchstart', handleUnlockGesture, { capture: true });
      window.removeEventListener('keydown', handleUnlockGesture, { capture: true });
    };
  }, [enabled, tryPlay]);

  // Synchronous trigger safe to call inside the intro exit click handler
  const startAudioNow = useCallback(() => {
    userMutedRef.current = false;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    audio.muted = false;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setIsMuted(false);
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    } else {
      setIsMuted(false);
      setIsPlaying(true);
    }
  }, []);

  const toggleMute = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      const audio = audioRef.current;
      if (!audio) return;

      if (isMuted || audio.paused || audio.muted) {
        userMutedRef.current = false;
        tryPlay(true);
      } else {
        userMutedRef.current = true;
        audio.muted = true;
        audio.pause();
        setIsMuted(true);
        setIsPlaying(false);
      }
    },
    [isMuted, tryPlay]
  );

  const handleAudioPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setIsPlaying(true);
    setIsMuted(audio.muted);
  }, []);

  const handleAudioPause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  return {
    audioRef,
    isMuted,
    isPlaying,
    startAudioNow,
    toggleMute,
    handleAudioPlay,
    handleAudioPause,
  };
}

interface SiteAudioPlayerProps {
  audioRef: React.RefObject<HTMLAudioElement>;
  isMuted: boolean;
  isPlaying: boolean;
  showFloatingButton: boolean;
  onToggleMute: (e?: React.MouseEvent) => void;
  onAudioPlay: () => void;
  onAudioPause: () => void;
}

export const SiteAudioPlayer: React.FC<SiteAudioPlayerProps> = ({
  audioRef,
  isMuted,
  isPlaying,
  showFloatingButton,
  onToggleMute,
  onAudioPlay,
  onAudioPause,
}) => {
  const showMutedState = isMuted || !isPlaying;

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/battleground_theme.mp3"
        loop
        preload="auto"
        onPlay={onAudioPlay}
        onPause={onAudioPause}
        aria-hidden="true"
      />

      {showFloatingButton && (
        <button
          type="button"
          data-audio-toggle="true"
          onClick={onToggleMute}
          aria-label={showMutedState ? 'Unmute background audio' : 'Mute background audio'}
          title={showMutedState ? 'Play Battleground Theme' : 'Mute Battleground Theme'}
          className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-dark-chocolate/95 hover:bg-bronze-brown border-2 border-gold-rich hover:border-gold-highlight text-gold-highlight shadow-[0_8px_24px_rgba(26,11,4,0.65)] backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {showMutedState ? (
            <>
              <VolumeX className="w-4 h-4 text-gold-highlight shrink-0" />
              <span className="font-label text-[11px] sm:text-xs uppercase tracking-wider text-cream-parchment font-bold">
                Unmute<span className="hidden sm:inline"> Audio</span>
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-gold-highlight shrink-0 animate-pulse" />
              <span className="font-label text-[11px] sm:text-xs uppercase tracking-wider text-gold-highlight font-bold">
                Mute<span className="hidden sm:inline"> Audio</span>
              </span>
            </>
          )}
        </button>
      )}
    </>
  );
};
