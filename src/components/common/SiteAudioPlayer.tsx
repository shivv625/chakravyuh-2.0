'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export type AutoplayStatus = 'checking' | 'allowed' | 'blocked';

export function useSiteAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const userMutedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayStatus, setAutoplayStatus] = useState<AutoplayStatus>('checking');

  const tryPlay = useCallback(async (forceUnmute = false) => {
    const audio = audioRef.current;
    if (!audio) return false;
    if (userMutedRef.current && !forceUnmute) return false;

    try {
      audio.volume = 0.6;
      audio.muted = false;
      if (!audio.paused) {
        setIsMuted(false);
        setIsPlaying(true);
        setAutoplayStatus('allowed');
        return true;
      }
      await audio.play();
      setIsMuted(false);
      setIsPlaying(true);
      setAutoplayStatus('allowed');
      return true;
    } catch (err: unknown) {
      const name = (err as { name?: string })?.name;
      if (name === 'NotAllowedError') {
        setAutoplayStatus('blocked');
      }
      setIsPlaying(false);
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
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
  }, [tryPlay]);

  // Synchronous play call inside click handler so Safari/Chrome/Edge/Brave always allow unmuted audio
  const unlockAudio = useCallback((): Promise<boolean> => {
    userMutedRef.current = false;
    const audio = audioRef.current;
    if (!audio) return Promise.resolve(false);

    audio.volume = 0.6;
    audio.muted = false;
    audio.currentTime = 0;

    try {
      const playPromise = audio.play();
      setIsMuted(false);
      setIsPlaying(true);
      setAutoplayStatus('allowed');

      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise
          .then(() => true)
          .catch(() => {
            setIsPlaying(false);
            return false;
          });
      }
      return Promise.resolve(true);
    } catch {
      setIsPlaying(false);
      return Promise.resolve(false);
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
    setAutoplayStatus('allowed');
    setIsMuted(audio.muted);
  }, []);

  const handleAudioPause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  return {
    audioRef,
    isMuted,
    isPlaying,
    autoplayStatus,
    unlockAudio,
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
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-dark-chocolate/95 hover:bg-bronze-brown border-2 border-gold-rich hover:border-gold-highlight text-gold-highlight shadow-[0_8px_24px_rgba(26,11,4,0.65)] backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {showMutedState ? (
            <>
              <VolumeX className="w-4 h-4 text-gold-highlight shrink-0" />
              <span className="font-label text-xs uppercase tracking-wider text-cream-parchment font-bold">
                Unmute Audio
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-gold-highlight shrink-0 animate-pulse" />
              <span className="font-label text-xs uppercase tracking-wider text-gold-highlight font-bold">
                Mute Audio
              </span>
            </>
          )}
        </button>
      )}
    </>
  );
};
