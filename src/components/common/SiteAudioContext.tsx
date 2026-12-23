'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
import { Volume2, VolumeX } from 'lucide-react';

interface SiteAudioContextValue {
  introCompleted: boolean;
  isIntroPlaying: boolean;
  isMuted: boolean;
  isPlaying: boolean;
  markIntroCompleted: () => void;
  setIntroPlaying: (playing: boolean) => void;
  startAudioNow: () => void;
  toggleMute: (e?: React.MouseEvent) => void;
  saveHomeScrollY: (scrollY: number) => void;
  consumeHomeScrollY: () => number | null;
}

const SiteAudioContext = createContext<SiteAudioContextValue | null>(null);

export function useSiteAudioContext() {
  const ctx = useContext(SiteAudioContext);
  if (!ctx) {
    throw new Error('useSiteAudioContext must be used inside SiteAudioProvider');
  }
  return ctx;
}

const SCROLL_STORAGE_KEY = 'chakravyuh_home_scroll_y';
const INTRO_STORAGE_KEY = 'chakravyuh_intro_completed';

export const SiteAudioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const homeScrollYRef = useRef<number | null>(null);

  const [introCompleted, setIntroCompleted] = useState(false);
  const [isIntroPlaying, setIsIntroPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Routes that should showcase ambient battleground theme music
  const isMusicRoute = pathname === '/' || pathname === '/organizers';
  // Never force intro overlay off-home, and pause ambient music while intro video plays or on payment/admin
  const shouldPlayAmbient =
    isMusicRoute && (pathname !== '/' || !isIntroPlaying);
  const showFloatingButton =
    isMusicRoute && (pathname !== '/' || !isIntroPlaying);

  // Sync intro state if user directly lands on /organizers (no intro video overlay on sub-routes)
  useEffect(() => {
    if (pathname !== '/') {
      setIsIntroPlaying(false);
    }
  }, [pathname]);

  const markIntroCompleted = useCallback(() => {
    setIntroCompleted(true);
    setIsIntroPlaying(false);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  const setIntroPlaying = useCallback((playing: boolean) => {
    setIsIntroPlaying(playing);
  }, []);

  const saveHomeScrollY = useCallback((scrollY: number) => {
    homeScrollYRef.current = scrollY;
    try {
      sessionStorage.setItem(SCROLL_STORAGE_KEY, String(Math.max(0, Math.round(scrollY))));
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  const consumeHomeScrollY = useCallback((): number | null => {
    const inMemory = homeScrollYRef.current;
    homeScrollYRef.current = null;
    try {
      const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
      sessionStorage.removeItem(SCROLL_STORAGE_KEY);
      if (inMemory !== null) return inMemory;
      if (raw !== null) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed >= 0) return parsed;
      }
    } catch {
      if (inMemory !== null) return inMemory;
    }
    return null;
  }, []);

  const tryPlay = useCallback(
    async (forceUnmute = false) => {
      if (!shouldPlayAmbient && !forceUnmute) return false;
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
    [shouldPlayAmbient]
  );

  // Manage playback cleanly across route transitions without recreating the <audio> element
  useEffect(() => {
    const audio = audioRef.current;
    if (!shouldPlayAmbient) {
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
  }, [shouldPlayAmbient, tryPlay]);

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

  const showMutedState = isMuted || !isPlaying;

  return (
    <SiteAudioContext.Provider
      value={{
        introCompleted,
        isIntroPlaying,
        isMuted,
        isPlaying,
        markIntroCompleted,
        setIntroPlaying,
        startAudioNow,
        toggleMute,
        saveHomeScrollY,
        consumeHomeScrollY,
      }}
    >
      {children}

      {/* Persistent Root-Level Audio Element (survives / <-> /organizers transitions) */}
      <audio
        ref={audioRef}
        src="/assets/battleground_theme.mp3"
        loop
        preload="auto"
        onPlay={() => {
          const a = audioRef.current;
          setIsPlaying(true);
          if (a) setIsMuted(a.muted);
        }}
        onPause={() => setIsPlaying(false)}
        aria-hidden="true"
      />

      {showFloatingButton && (
        <button
          type="button"
          data-audio-toggle="true"
          onClick={toggleMute}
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
    </SiteAudioContext.Provider>
  );
};
