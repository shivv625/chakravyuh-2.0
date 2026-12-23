'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  COORDINATORS,
  Coordinator,
  buildPortraitSvg,
} from '@/data/coordinators';
import { useSiteAudioContext } from '@/components/common/SiteAudioContext';
import '@/styles/organizers-gallery.css';

interface CoordinatorsModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  isStandalonePage?: boolean;
}

const ROW_SIZE = 16;
const CARD_STEP_PX = 192 + 44; // Original card width (192px) + 44px exhibition gap

const DROP_PATTERN = [40, 16, 48, 12, 36, 20];
const TILT_PATTERN = [-0.75, 0.65, -0.55, 0.7, -0.5, 0.75];
const FLOAT_ANIMS = ['orgBreezeFloatA', 'orgBreezeFloatB', 'orgBreezeFloatC'];
const FLOAT_DURATIONS = [5.3, 6.4, 5.8, 7.1, 6.0, 6.8, 5.5, 7.5];

const rowOneItems = COORDINATORS.slice(0, ROW_SIZE);
const rowTwoItems = COORDINATORS.slice(ROW_SIZE);

const ROWS = [
  {
    index: 1,
    label: 'ROW 01',
    rangeLabel: `ID 01–${String(rowOneItems.length).padStart(2, '0')}`,
    items: rowOneItems,
  },
  {
    index: 2,
    label: 'ROW 02',
    rangeLabel: `ID ${String(ROW_SIZE + 1).padStart(2, '0')}–${String(COORDINATORS.length).padStart(2, '0')}`,
    items: rowTwoItems,
  },
];

function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}

type SocialKey = 'linkedin' | 'instagram' | 'portfolio';

const SOCIAL_ICONS: Record<SocialKey, { src: string; label: string }> = {
  linkedin: { src: '/organizers/icons/linkedin.png', label: 'LinkedIn' },
  instagram: { src: '/organizers/icons/instagram.png', label: 'Instagram' },
  portfolio: { src: '/organizers/icons/portfolio.png', label: 'Portfolio' },
};

function SocialGroup({
  coordinator,
  className,
}: {
  coordinator: Coordinator;
  className: string;
}) {
  const keys: SocialKey[] = ['linkedin', 'instagram', 'portfolio'];

  return (
    <>
      {keys.map((key) => {
        const { src, label } = SOCIAL_ICONS[key];
        const rawUrl =
          (coordinator.socials && coordinator.socials[key]) || coordinator[key] || '';
        const url = typeof rawUrl === 'string' ? rawUrl.trim() : '';
        const iconEl = (
          <img
            className="social-icon-img"
            src={src}
            alt=""
            draggable={false}
            decoding="async"
          />
        );

        if (url) {
          const title = `${label} — ${coordinator.name}`;
          return (
            <a
              key={key}
              className={className}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={title}
              title={title}
            >
              {iconEl}
            </a>
          );
        }

        return (
          <span
            key={key}
            className={`${className} is-unlinked`}
            role="img"
            aria-label={`${label} — ${coordinator.name} (link not provided)`}
            title={`${label} (link not provided)`}
          >
            {iconEl}
          </span>
        );
      })}
    </>
  );
}

function IdCard({
  coordinator,
  interactive,
  idPrefix,
  onOpenProfile,
}: {
  coordinator: Coordinator;
  interactive: boolean;
  idPrefix: string;
  onOpenProfile?: (id: number) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [coordinator.id]);

  const portraitHtml = buildPortraitSvg(coordinator, idPrefix);
  const showPhoto = Boolean(coordinator.photoUrl) && !imgFailed;
  const pos = coordinator.photoPos || '50% 25%';
  const scale = Number(coordinator.photoScale) || 1;
  const photoStyle: React.CSSProperties =
    scale > 1
      ? { objectPosition: pos, transform: `scale(${scale})`, transformOrigin: pos }
      : { objectPosition: pos };

  const innerContent = (
    <>
      <div className="id-card__header">
        <div className="id-card__brand">
          <div className="id-card__brand-name">
            CHAKRAVYUH <span>2.0</span>
          </div>
          <div className="id-card__brand-sub">NATIONAL LEVEL 36 HOUR HACKATHON</div>
        </div>
      </div>

      <div className="id-card__photo">
        {showPhoto ? (
          <img
            src={coordinator.photoUrl}
            alt={coordinator.name}
            style={photoStyle}
            loading="eager"
            decoding="async"
            draggable={false}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div
            className="id-card__photo-svg"
            dangerouslySetInnerHTML={{ __html: portraitHtml }}
          />
        )}
      </div>

      <div className="id-card__identity">
        <h2 className="id-card__name">{coordinator.name}</h2>
        <p className="id-card__role">{coordinator.role}</p>
      </div>
    </>
  );

  return (
    <div className="id-card">
      <div className="id-card__inner">
        <div className="id-card__slot" aria-hidden="true" />
        {interactive ? (
          <button
            type="button"
            className="id-card__card-trigger"
            onClick={() => onOpenProfile?.(coordinator.id)}
            aria-label={`Explore profile of ${coordinator.name}, ${coordinator.role}`}
          >
            {innerContent}
          </button>
        ) : (
          <div className="id-card__card-trigger">{innerContent}</div>
        )}

        <div
          className="id-card__footer"
          aria-label="Coordinator social and portfolio links"
        >
          <SocialGroup coordinator={coordinator} className="id-card__social-link" />
        </div>
      </div>
    </div>
  );
}

function HangingRow({
  row,
  onOpenProfile,
}: {
  row: (typeof ROWS)[number];
  onOpenProfile: (id: number) => void;
}) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const suppressClickUntilRef = useRef(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncButtons = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth);
    const left = vp.scrollLeft;
    setCanPrev(left > 2);
    setCanNext(left < maxScroll - 2);
  }, []);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    syncButtons();

    let rafPending = false;
    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          syncButtons();
        });
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth);
      if (maxScroll <= 1) return;

      const scrollingRight = event.deltaY > 0;
      const left = vp.scrollLeft;
      const canScrollRight = left < maxScroll - 1;
      const canScrollLeft = left > 1;

      if ((scrollingRight && canScrollRight) || (!scrollingRight && canScrollLeft)) {
        event.preventDefault();
        vp.scrollLeft = left + event.deltaY;
      }
    };

    let isPointerDown = false;
    let hasDragged = false;
    let startX = 0;
    let startScrollLeft = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || event.button !== 0) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('a.id-card__social-link')) return;
      isPointerDown = true;
      hasDragged = false;
      startX = event.clientX;
      startScrollLeft = vp.scrollLeft;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!isPointerDown) return;
      const deltaX = event.clientX - startX;
      if (!hasDragged && Math.abs(deltaX) > 6) {
        hasDragged = true;
        vp.classList.add('is-dragging');
        vp.setPointerCapture(event.pointerId);
      }
      if (hasDragged) {
        vp.scrollLeft = startScrollLeft - deltaX;
      }
    };

    const endDrag = (event: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      if (hasDragged) {
        vp.classList.remove('is-dragging');
        if (vp.hasPointerCapture(event.pointerId)) {
          vp.releasePointerCapture(event.pointerId);
        }
        suppressClickUntilRef.current = performance.now() + 120;
      }
    };

    const onResize = () => requestAnimationFrame(syncButtons);

    vp.addEventListener('scroll', onScroll, { passive: true });
    vp.addEventListener('wheel', onWheel, { passive: false });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      vp.removeEventListener('scroll', onScroll);
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', endDrag);
      vp.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('resize', onResize);
    };
  }, [syncButtons]);

  const handleStepScroll = (dir: number) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const step = vp.clientWidth < 680 ? CARD_STEP_PX : CARD_STEP_PX * 3;
    vp.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleOpenProfile = (id: number) => {
    if (performance.now() < suppressClickUntilRef.current) return;
    onOpenProfile(id);
  };

  return (
    <div className="hanging-row" data-row-index={row.index}>
      <div className="row-controls-bar">
        <div className="row-label">
          <span className="row-label__dot" aria-hidden="true" />
          <span>
            {row.label} &bull; {row.rangeLabel}
          </span>
        </div>
        <div className="row-scroll-controls">
          <span className="row-scroll-status">{row.items.length} WARRIORS</span>
          <button
            type="button"
            className="row-scroll-btn"
            disabled={!canPrev}
            onClick={() => handleStepScroll(-1)}
            aria-label={`Scroll ${row.label} left`}
          >
            &#8592;
          </button>
          <button
            type="button"
            className="row-scroll-btn"
            disabled={!canNext}
            onClick={() => handleStepScroll(1)}
            aria-label={`Scroll ${row.label} right`}
          >
            &#8594;
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="row-viewport"
        tabIndex={0}
        aria-label={`${row.label}: Coordinators ${row.rangeLabel}`}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            viewportRef.current?.scrollBy({ left: CARD_STEP_PX, behavior: 'smooth' });
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            viewportRef.current?.scrollBy({ left: -CARD_STEP_PX, behavior: 'smooth' });
          }
        }}
      >
        <div className="row-track">
          <div className="hanging-rod-wrapper" aria-hidden="true">
            <span className="hanging-rod-finial" />
            <span className="hanging-rod-bar" />
            <span className="hanging-rod-finial" />
          </div>
          <div className="cards-row">
            {row.items.map((coord, colIndex) => {
              const slotIndex = colIndex + (row.index - 1);
              const seed = coord.id;
              const drop = DROP_PATTERN[slotIndex % DROP_PATTERN.length];
              const tilt = TILT_PATTERN[slotIndex % TILT_PATTERN.length];
              const animName = FLOAT_ANIMS[(seed + slotIndex) % FLOAT_ANIMS.length];
              const duration =
                FLOAT_DURATIONS[(seed * 3 + slotIndex) % FLOAT_DURATIONS.length];
              const delay = -((seed * 1.37) % duration).toFixed(2);
              const swaySign = seed % 2 === 0 ? 1 : -1;
              const swayX = (swaySign * (3.2 + (seed % 4) * 0.5)).toFixed(2);
              const bobY = (3.8 + (seed % 3) * 0.7).toFixed(2);
              const swingDeg = (1.05 + (seed % 4) * 0.14).toFixed(2);
              const curveShift = slotIndex % 2 === 0 ? -5 : 5;
              const strapGradId = `strap-grad-${coord.id}`;

              return (
                <article
                  key={coord.id}
                  className="card-hanger"
                  data-card-id={coord.id}
                >
                  <div
                    className="card-pendulum"
                    style={
                      {
                        '--drop': `${drop + 16}px`,
                        '--base-tilt': `${tilt}deg`,
                        '--float-anim': animName,
                        '--float-dur': `${duration}s`,
                        '--float-delay': `${delay}s`,
                        '--sway-x': `${swayX}px`,
                        '--bob-y': `${bobY}px`,
                        '--swing-deg': `${swingDeg}deg`,
                      } as React.CSSProperties
                    }
                  >
                    <div className="strap-assembly" aria-hidden="true">
                      <svg
                        className="strap-ribbon"
                        viewBox="0 0 28 100"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient
                            id={strapGradId}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="#6d5640" />
                            <stop offset="50%" stopColor="#9b8167" />
                            <stop offset="100%" stopColor="#5e4935" />
                          </linearGradient>
                        </defs>
                        <path
                          d={`M ${14 + curveShift} 0 Q ${14 - curveShift * 0.8} 48 14 100`}
                          stroke={`url(#${strapGradId})`}
                          strokeWidth="7.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="metal-clip" />
                    </div>

                    <IdCard
                      coordinator={coord}
                      interactive={true}
                      idPrefix="card"
                      onOpenProfile={handleOpenProfile}
                    />
                  </div>

                  <div className="card-caption-bar">
                    <span className="card-index">#{padTwo(coord.id)}</span>
                    <button
                      type="button"
                      className="explore-btn"
                      onClick={() => handleOpenProfile(coord.id)}
                      aria-label={`Explore profile of ${coord.name}`}
                    >
                      EXPLORE PROFILE <span aria-hidden="true">&#8594;</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export const CoordinatorsModal: React.FC<CoordinatorsModalProps> = ({
  isOpen = true,
  onClose,
  isStandalonePage = false,
}) => {
  const { markIntroCompleted } = useSiteAudioContext();
  const [activeModalIndex, setActiveModalIndex] = useState<number>(-1);
  const profileCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const preloadedRef = useRef(false);

  // Warm browser image cache after portal idle so portraits render instantly on open
  useEffect(() => {
    if (preloadedRef.current) return;

    const preloadAll = () => {
      if (preloadedRef.current) return;
      preloadedRef.current = true;
      const urls = [
        '/organizers/logo/chakravyuh-logo.jpg',
        '/organizers/icons/linkedin.png',
        '/organizers/icons/instagram.png',
        '/organizers/icons/portfolio.png',
        ...COORDINATORS.map((c) => c.photoUrl).filter((u): u is string => Boolean(u)),
      ];
      urls.forEach((src) => {
        const img = new window.Image();
        img.decoding = 'async';
        img.src = src;
      });
    };

    if (isOpen) {
      preloadAll();
      return;
    }

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(preloadAll, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timer = globalThis.setTimeout(preloadAll, 900);
    return () => globalThis.clearTimeout(timer);
  }, [isOpen]);

  // Lock body scroll while Organizers modal overlay is open
  useEffect(() => {
    if (!isOpen) {
      setActiveModalIndex(-1);
      return;
    }
    if (isStandalonePage) return;

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, isStandalonePage]);

  // Keyboard handling (Profile modal Esc / Prev / Next first, then modal Esc)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeModalIndex >= 0) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setActiveModalIndex(-1);
        } else if (event.key === 'ArrowLeft' && activeModalIndex > 0) {
          event.preventDefault();
          setActiveModalIndex((prev) => prev - 1);
        } else if (
          event.key === 'ArrowRight' &&
          activeModalIndex < COORDINATORS.length - 1
        ) {
          event.preventDefault();
          setActiveModalIndex((prev) => prev + 1);
        }
        return;
      }

      if (!isStandalonePage && event.key === 'Escape' && onClose) {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isStandalonePage, activeModalIndex, onClose]);

  useEffect(() => {
    if (activeModalIndex >= 0) {
      profileCloseBtnRef.current?.focus();
    }
  }, [activeModalIndex]);

  if (!isOpen) return null;

  const activeCoordinator =
    activeModalIndex >= 0 ? COORDINATORS[activeModalIndex] : null;

  const openProfileById = (coordinatorId: number) => {
    const idx = COORDINATORS.findIndex((c) => c.id === coordinatorId);
    if (idx !== -1) {
      setActiveModalIndex(idx);
    }
  };

  return (
    <div
      className={`org-gallery-root${isStandalonePage ? ' org-gallery-standalone' : ''}`}
      {...(!isStandalonePage
        ? {
            role: 'dialog',
            'aria-modal': true,
            'aria-labelledby': 'warriors-heading',
          }
        : {})}
    >
      {/* Faint Chakravyuh Mandala Backdrop */}
      <div className="page-backdrop" aria-hidden="true">
        <svg className="chakravyuh-mandala" viewBox="0 0 1200 1200" fill="none">
          <circle
            cx="600"
            cy="600"
            r="540"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="600" cy="600" r="460" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="600"
            cy="600"
            r="380"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          <circle cx="600" cy="600" r="295" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="600" cy="600" r="205" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="600"
            cy="600"
            r="120"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <g stroke="currentColor" strokeWidth="0.9" opacity="0.75">
            <line x1="600" y1="20" x2="600" y2="1180" />
            <line x1="20" y1="600" x2="1180" y2="600" />
            <line x1="189" y1="189" x2="1011" y2="1011" />
            <line x1="1011" y1="189" x2="189" y2="1011" />
            <line x1="378" y1="64" x2="822" y2="1136" />
            <line x1="822" y1="64" x2="378" y2="1136" />
            <line x1="64" y1="378" x2="1136" y2="822" />
            <line x1="64" y1="822" x2="1136" y2="378" />
          </g>
        </svg>
      </div>

      {/* Top Brand Header */}
      <header className="site-header">
        <div className="site-header__inner">
          {isStandalonePage ? (
            <Link
              href="/"
              scroll={false}
              onClick={() => markIntroCompleted()}
              className="brand-lockup"
              aria-label="CHAKRAVYUH 2.0 Home"
            >
              <span className="brand-emblem">
                <img
                  className="brand-logo"
                  src="/organizers/logo/chakravyuh-logo.jpg"
                  alt="CHAKRAVYUH 2.0 Official Logo"
                  draggable={false}
                />
              </span>
              <span className="brand-text">
                <span className="brand-title">
                  CHAKRAVYUH <span className="brand-version">2.0</span>
                </span>
                <span className="brand-subtitle">
                  A Flagship National-Level Hackathon Spanning 36 Hours
                </span>
              </span>
            </Link>
          ) : (
            <a
              href="#warriors"
              onClick={(e) => e.preventDefault()}
              className="brand-lockup"
              aria-label="CHAKRAVYUH 2.0 Home"
            >
              <span className="brand-emblem">
                <img
                  className="brand-logo"
                  src="/organizers/logo/chakravyuh-logo.jpg"
                  alt="CHAKRAVYUH 2.0 Official Logo"
                  draggable={false}
                />
              </span>
              <span className="brand-text">
                <span className="brand-title">
                  CHAKRAVYUH <span className="brand-version">2.0</span>
                </span>
                <span className="brand-subtitle">
                  A Flagship National-Level Hackathon Spanning 36 Hours
                </span>
              </span>
            </a>
          )}

          <div className="site-header__actions">
            <div className="header-meta">
              <span className="meta-dot" aria-hidden="true" />
              <span>THE ORGANIZING COLLECTIVE</span>
              <span className="meta-divider" aria-hidden="true">
                |
              </span>
              <span>EDITION / 02</span>
            </div>

            {isStandalonePage ? (
              <Link
                href="/"
                scroll={false}
                onClick={() => markIntroCompleted()}
                className="org-close-btn"
                aria-label="Back to home website"
              >
                <span>&#8592;</span>
                <span>Back Home</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="org-close-btn"
                aria-label="Close organizers gallery"
              >
                <span>&#10005;</span>
                <span>Close</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Warriors Exhibition Section */}
      <main id="warriors" className="warriors-section">
        <div className="exhibition-frame">
          {/* Section Heading & Narrative */}
          <section className="section-intro" aria-labelledby="warriors-heading">
            <div className="intro-left">
              <div className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                <span>THE FORMATION BEHIND THE INNOVATION</span>
              </div>
              <h1 id="warriors-heading" className="hero-title">
                MEET THE WARRIORS
                <br />
                BEHIND THE MISSION
              </h1>
            </div>

            <div className="intro-right">
              <p className="intro-lead">
                Different minds. Different strengths. One extraordinary mission.
              </p>
              <p className="intro-body">
                Every great mission is powered by extraordinary people. Meet the dedicated
                minds, creative thinkers, and leaders working together to make CHAKRAVYUH
                2.0 happen.
              </p>
            </div>
          </section>

          {/* Two-Row Horizontal Scrolling Hanging ID Card Gallery */}
          <section
            className="hanging-gallery"
            aria-label="Organizing Committee Hanging ID Card Gallery"
          >
            <div id="gallery-stage" className="gallery-stage">
              {ROWS.map((row) => (
                <HangingRow
                  key={row.index}
                  row={row}
                  onOpenProfile={openProfileById}
                />
              ))}
            </div>

            <div className="gallery-watermark-center" aria-hidden="true">
              <span>DRIVEN BY POSSIBILITY</span>
            </div>
          </section>

          {/* Gallery Footer */}
          <footer className="gallery-footer">
            <div className="footer-caption">
              <span className="footer-caption__title">THE WARRIORS OF THE MISSION</span>
              <span className="footer-caption__range">
                ROW 01: ID 01–{padTwo(rowOneItems.length)} &nbsp;&bull;&nbsp; ROW 02: ID {padTwo(ROW_SIZE + 1)}–{padTwo(COORDINATORS.length)}
              </span>
            </div>

            <div className="exhibition-status" aria-label="Gallery Summary">
              <span className="status-pill">{COORDINATORS.length} ORGANIZERS</span>
              <span className="status-hint">DRAG, SCROLL, OR USE ARROWS PER ROW</span>
            </div>
          </footer>
        </div>
      </main>

      {/* Coordinator Profile Modal */}
      {activeCoordinator && (
        <div
          id="profile-modal"
          className="profile-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-name"
        >
          <div
            className="profile-modal__backdrop"
            onClick={() => setActiveModalIndex(-1)}
          />
          <div className="profile-modal__panel">
            <button
              ref={profileCloseBtnRef}
              id="modal-close-btn"
              className="profile-modal__close"
              type="button"
              onClick={() => setActiveModalIndex(-1)}
              aria-label="Close profile modal"
            >
              &#10005;
            </button>

            <div className="profile-modal__content">
              <div className="profile-modal__badge-col">
                <div id="modal-mini-card" className="modal-card-preview">
                  <IdCard
                    coordinator={activeCoordinator}
                    interactive={false}
                    idPrefix="modal"
                  />
                </div>
              </div>

              <div className="profile-modal__info-col">
                <div className="modal-eyebrow">
                  <span id="modal-serial">{activeCoordinator.serial}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span id="modal-division">{activeCoordinator.division}</span>
                </div>
                <h2 id="modal-name" className="modal-name">
                  {activeCoordinator.name}
                </h2>
                <p id="modal-role" className="modal-role">
                  {activeCoordinator.role}
                </p>
                <p id="modal-bio" className="modal-bio">
                  {activeCoordinator.bio}
                </p>

                <div
                  id="modal-socials"
                  className="modal-socials"
                  aria-label="Coordinator social and portfolio links"
                >
                  <SocialGroup
                    coordinator={activeCoordinator}
                    className="modal-social-link"
                  />
                </div>

                <div className="modal-actions">
                  <button
                    id="modal-prev-btn"
                    type="button"
                    className="modal-nav-btn"
                    disabled={activeModalIndex <= 0}
                    onClick={() => setActiveModalIndex((prev) => Math.max(0, prev - 1))}
                  >
                    &#8592; Prev Warrior
                  </button>
                  <button
                    id="modal-next-btn"
                    type="button"
                    className="modal-nav-btn"
                    disabled={activeModalIndex >= COORDINATORS.length - 1}
                    onClick={() =>
                      setActiveModalIndex((prev) =>
                        Math.min(COORDINATORS.length - 1, prev + 1)
                      )
                    }
                  >
                    Next Warrior &#8594;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
