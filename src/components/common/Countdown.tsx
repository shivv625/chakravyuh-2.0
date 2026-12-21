'use client';

import React, { useEffect, useState } from 'react';

interface CountdownProps {
  targetDate: string;
  label?: string;
  className?: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({
  targetDate,
  label = 'Registration Closes In',
  className = '',
}) => {
  const [time, setTime] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(targetDate).getTime();

    const calculate = () => {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
        return;
      }

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isPast: false,
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div
        className={`flex flex-col items-center gap-1.5 sm:gap-2 max-w-lg w-full ${className}`}
        aria-label="Registration Closes Countdown"
      >
        <div className="flex items-center justify-center gap-2.5">
          <span className="w-5 sm:w-8 h-px bg-dark-chocolate/45" aria-hidden="true" />
          <span className="px-3 py-0.5 rounded-full bg-dark-chocolate/90 border border-gold-rich/80 font-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold-highlight font-bold shadow-xs">
            {label}
          </span>
          <span className="w-5 sm:w-8 h-px bg-dark-chocolate/45" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full">
          {['Days', 'Hrs', 'Min', 'Sec'].map((unitLabel) => (
            <div
              key={unitLabel}
              className="bg-dark-chocolate border border-gold-rich rounded p-2 sm:p-3 flex flex-col items-center shadow"
            >
              <span className="font-headline text-headline-md md:text-headline-lg text-gold-highlight tabular-nums">
                --
              </span>
              <span className="font-label text-label-sm uppercase text-cream-parchment">
                {unitLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0') },
    { label: 'Hrs', value: String(time.hours).padStart(2, '0') },
    { label: 'Min', value: String(time.minutes).padStart(2, '0') },
    { label: 'Sec', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div
      className={`flex flex-col items-center gap-1.5 sm:gap-2 max-w-lg w-full ${className}`}
      aria-label="Registration Closes Countdown"
    >
      <div className="flex items-center justify-center gap-2.5">
        <span className="w-5 sm:w-8 h-px bg-dark-chocolate/45" aria-hidden="true" />
        <span className="px-3 py-0.5 rounded-full bg-dark-chocolate/90 border border-gold-rich/80 font-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold-highlight font-bold shadow-xs">
          {time.isPast ? 'Registration Closed' : label}
        </span>
        <span className="w-5 sm:w-8 h-px bg-dark-chocolate/45" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="bg-dark-chocolate border border-gold-rich rounded p-2 sm:p-3 flex flex-col items-center shadow hover:border-gold-highlight transition-colors"
          >
            <span className="font-headline text-headline-md md:text-headline-lg text-gold-highlight tabular-nums">
              {unit.value}
            </span>
            <span className="font-label text-label-sm uppercase text-cream-parchment">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
