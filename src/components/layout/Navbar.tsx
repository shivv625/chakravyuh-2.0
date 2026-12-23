'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/content/site';
import { RibbonButton } from '@/components/common/RibbonButton';
import { useSiteAudioContext } from '@/components/common/SiteAudioContext';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onRegisterClick?: () => void;
  onCoordinatorsClick?: () => void;
  onPatronageClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onRegisterClick,
  onCoordinatorsClick,
  onPatronageClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { markIntroCompleted, saveHomeScrollY } = useSiteAudioContext();

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'PS & Tracks', href: '#tracks' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Guidelines', href: '#guidelines' },
    { label: 'Organizers', href: '/organizers' },
    { label: 'Patronage', href: '#patronage' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver for active section
    const sections = ['hero', 'about', 'tracks', 'timeline', 'guidelines', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px',
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Trap focus or prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#coordinators') {
      e.preventDefault();
      setMobileMenuOpen(false);
      if (onCoordinatorsClick) {
        onCoordinatorsClick();
      }
      return;
    }
    if (href === '#patronage') {
      e.preventDefault();
      setMobileMenuOpen(false);
      if (onPatronageClick) {
        onPatronageClick();
      }
      return;
    }
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        id="site-navbar"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-state-change ${
          isScrolled
            ? 'bg-cream-parchment/95 backdrop-blur-md border-b-2 border-gold-rich shadow-md py-3'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="w-12 h-12 flex items-center justify-center transition-transform group-hover:scale-108 duration-card-lift drop-shadow-md">
              <Image
                src="/assets/chakravyuh_logo.png"
                alt="Chakravyuh 2.0 Official Logo"
                width={48}
                height={48}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-title-lg text-dark-chocolate leading-none">
                CHAKRAVYUH
              </span>
              <span className="font-label text-label-sm text-bronze-brown tracking-widest leading-none mt-1 uppercase">
                2nd edition
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-7" aria-label="Primary">
            {navLinks.map((link) => {
              if (!link.href.startsWith('#')) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => {
                      if (link.href === '/organizers') {
                        markIntroCompleted();
                        saveHomeScrollY(window.scrollY);
                      }
                    }}
                    className="inline-flex items-center whitespace-nowrap font-label text-label-sm uppercase leading-none transition-colors relative py-1.5 text-dark-chocolate hover:text-saffron"
                  >
                    {link.label}
                  </Link>
                );
              }
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`inline-flex items-center whitespace-nowrap font-label text-label-sm uppercase leading-none transition-colors relative py-1.5 ${
                    isActive
                      ? 'text-saffron font-bold'
                      : 'text-dark-chocolate hover:text-saffron'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-saffron rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <RibbonButton
              type="button"
              onClick={onRegisterClick}
              variant="primary"
              size="md"
              className="hidden sm:inline-flex whitespace-nowrap shrink-0"
            >
              Register Now
            </RibbonButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-bronze-brown bg-cream-parchment text-bronze-brown hover:bg-light-surface-container transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Parchment Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="fixed inset-0 z-50 bg-cream-parchment flex flex-col justify-between p-6 overflow-y-auto animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between border-b border-gold-rich pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 flex items-center justify-center drop-shadow-xs">
                <Image
                  src="/assets/chakravyuh_logo.png"
                  alt="Chakravyuh 2.0 Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-title-lg text-bronze-brown leading-none">
                  CHAKRAVYUH
                </span>
                <span className="font-label text-[10px] text-bronze-brown tracking-widest uppercase mt-0.5">
                  2nd edition
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-bronze-brown text-bronze-brown hover:bg-light-surface-container transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 py-8 text-center">
            {navLinks.map((link) =>
              !link.href.startsWith('#') ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    if (link.href === '/organizers') {
                      markIntroCompleted();
                      saveHomeScrollY(window.scrollY);
                    }
                    setMobileMenuOpen(false);
                  }}
                  className="font-headline text-headline-md text-bronze-brown hover:text-saffron transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-headline text-headline-md text-bronze-brown hover:text-saffron transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          <div className="pt-6 border-t border-gold-rich flex flex-col items-center gap-3">
            <RibbonButton
              href="#register"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onRegisterClick) onRegisterClick();
              }}
              variant="primary"
              size="lg"
              className="w-full max-w-xs"
            >
              Register Now
            </RibbonButton>
            <span className="font-label text-label-sm uppercase text-bronze-brown tracking-widest">
              GITA Autonomous College · BPUT Odisha
            </span>
          </div>
        </div>
      )}
    </>
  );
};
