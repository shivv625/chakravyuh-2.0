'use client';

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { RibbonBannerSection } from '@/components/sections/RibbonBannerSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProblemStatementsSection } from '@/components/sections/ProblemStatementsSection';
import { TimelineSection } from '@/components/sections/TimelineSection';
import { GlimpseSection } from '@/components/sections/GlimpseSection';
import { GuidelinesSection } from '@/components/sections/GuidelinesSection';
import { OrganizedBySection } from '@/components/sections/OrganizedBySection';
import { PatronageModal } from '@/components/sections/PatronageModal';
import { CommunitySection } from '@/components/sections/CommunitySection';
import { ContactSection } from '@/components/sections/ContactSection';
import { RegistrationModal } from '@/components/sections/RegistrationModal';
import { IntroVideoTransition } from '@/components/common/IntroVideoTransition';
import { useSiteAudioContext } from '@/components/common/SiteAudioContext';
import { CustomCursor } from '@/components/common/CustomCursor';
import { ConfirmedRegistration } from '@/lib/registration';

function PortalReturnWatcher({
  onConfirmedReturn,
}: {
  onConfirmedReturn: (data: ConfirmedRegistration) => void;
}) {
  const searchParams = useSearchParams();
  const handledRef = useRef(false);

  useEffect(() => {
    if (handledRef.current) return;
    const regStatus = searchParams.get('registration');
    if (regStatus === 'success') {
      try {
        const raw = sessionStorage.getItem('chakravyuh_confirmed_team');
        if (raw) {
          handledRef.current = true;
          const parsed: ConfirmedRegistration = JSON.parse(raw);
          sessionStorage.setItem('chakravyuh_intro_shown', 'true');
          onConfirmedReturn(parsed);
        }
      } catch {
        // Ignore parse error
      }
    }
  }, [searchParams, onConfirmedReturn]);

  return null;
}

export default function PortalPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [patronageModalOpen, setPatronageModalOpen] = useState(false);
  const [confirmedTeam, setConfirmedTeam] = useState<ConfirmedRegistration | null>(null);
  const [initialProblemStatementId, setInitialProblemStatementId] = useState<string | undefined>(
    undefined
  );

  const {
    introCompleted,
    markIntroCompleted,
    setIntroPlaying,
    startAudioNow,
    consumeHomeScrollY,
  } = useSiteAudioContext();

  // Keep intro playing state synced on mount: skip intro immediately if already seen or returning from sub-routes
  useEffect(() => {
    setIntroPlaying(!introCompleted);
  }, [introCompleted, setIntroPlaying]);

  // Restore exact scroll position when returning from /organizers (without jumping back to intro)
  useEffect(() => {
    if (!introCompleted) return;
    const savedY = consumeHomeScrollY();
    if (savedY === null) return;

    const restore = () => {
      window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
    };
    restore();
    const raf = requestAnimationFrame(restore);
    const timer = window.setTimeout(restore, 60);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [introCompleted, consumeHomeScrollY]);

  const handleIntroComplete = useCallback(
    (triggeredByUser?: boolean) => {
      markIntroCompleted();
      if (triggeredByUser) {
        startAudioNow();
      }
    },
    [markIntroCompleted, startAudioNow]
  );

  const handleConfirmedReturn = useCallback(
    (data: ConfirmedRegistration) => {
      markIntroCompleted();
      setConfirmedTeam(data);
      setModalOpen(true);
    },
    [markIntroCompleted]
  );

  const handleOpenRegistration = (psId?: string) => {
    setConfirmedTeam(null);
    setInitialProblemStatementId(typeof psId === 'string' ? psId : undefined);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream-parchment text-navy-ink selection:bg-gold-highlight selection:text-dark-chocolate">
      <Suspense fallback={null}>
        <PortalReturnWatcher onConfirmedReturn={handleConfirmedReturn} />
      </Suspense>

      {/* 1. Cinematic Intro Video Loading Overlay (Skipped automatically when returning from /organizers or payment) */}
      <IntroVideoTransition
        onComplete={handleIntroComplete}
        skipInitial={introCompleted}
      />

      {/* 2. Custom Gold Cursor Glow on Desktop */}
      <CustomCursor />

      {/* 3. Sticky Responsive Navbar */}
      <Navbar
        onRegisterClick={handleOpenRegistration}
        onPatronageClick={() => setPatronageModalOpen(true)}
      />

      {/* 4. Main Section Sequence — GlimpseSection is placed above Guidelines/FAQs, ending at ContactSection */}
      <main>
        <HeroSection onRegisterClick={handleOpenRegistration} />
        <RibbonBannerSection />
        <AboutSection />
        <ProblemStatementsSection onRegisterClick={handleOpenRegistration} />
        <TimelineSection />
        <GlimpseSection />
        <GuidelinesSection />
        <OrganizedBySection />
        <CommunitySection />
        <ContactSection />
      </main>

      {/* 5. Patronage Showcase Overlay (Opened on navbar click) */}
      <PatronageModal
        isOpen={patronageModalOpen}
        onClose={() => setPatronageModalOpen(false)}
      />

      {/* 6. Registration Modal Overlay (Opened on Register buttons or on payment return) */}
      <RegistrationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        confirmedData={confirmedTeam}
        initialProblemStatementId={initialProblemStatementId}
      />
    </div>
  );
}
