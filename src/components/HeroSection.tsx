import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { HERO_IMAGE_URL } from '../data/celebrationData';

interface CountdownTime {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isArrived: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function getCountdown(): CountdownTime {
  const targetDate = new Date('2026-12-25T00:00:00').getTime();
  const diff = Math.max(0, targetDate - Date.now());
  return {
    days: String(Math.floor(diff / 86400000)).padStart(2, '0'),
    hours: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
    minutes: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
    seconds: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'),
    isArrived: diff === 0,
  };
}

export const HeroSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownTime>(getCountdown);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdownCells = [
    { label: 'Days', value: countdown.days, accent: true },
    { label: 'Hrs', value: countdown.hours, accent: false },
    { label: 'Min', value: countdown.minutes, accent: false },
    { label: 'Sec', value: countdown.seconds, accent: false },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-20 pb-gutter-lg px-gutter-md md:px-gutter-lg overflow-hidden"
    >
      {/* Atmospheric Backdrop */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE_URL}
            alt="Ruby and champagne gold Christmas ornament"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover opacity-35"
          />
        ) : (
          <div className="w-full h-full bg-[radial-gradient(circle_at_70%_25%,rgba(155,27,48,0.35),rgba(11,59,46,0.2)_45%,rgba(11,11,14,1)_80%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-surface/90 via-surface/70 to-surface" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-lg my-auto py-gutter-lg">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="font-mono text-mono-sm text-accent uppercase tracking-widest"
          >
            25.12.2026 — Celebrating Beryl
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance"
          >
            A DECEMBER TO REMEMBER.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-xl"
          >
            Twenty-two years. Countless memories. One extraordinary journey.
          </motion.p>

          {/* 4-Cell Countdown */}
          <div
            aria-label="Countdown to December 25, 2026"
            className="grid grid-cols-4 gap-gutter-sm md:gap-gutter-md pt-gutter-xs max-w-lg"
          >
            {countdownCells.map((cell, index) => (
              <motion.div
                key={cell.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.22 + index * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                className="bg-surface-container-low/90 border border-outline-variant rounded p-gutter-sm md:p-gutter-md flex flex-col items-center"
              >
                <span
                  className={`font-mono text-title-lg md:text-mono-lg tabular-nums ${
                    cell.accent ? 'text-accent' : 'text-on-surface'
                  }`}
                >
                  {cell.value}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  {cell.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
            className="flex flex-col sm:flex-row gap-gutter-sm md:gap-gutter-md pt-gutter-sm"
          >
            <motion.a
              href="#advent"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              Open Advent Calendar
            </motion.a>
            <motion.a
              href="#chapter-22"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-surface-container-low hover:bg-surface-container text-accent border border-accent/50 rounded font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              Read Chapter 22
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT_EXPO }}
        className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between border-t border-outline-variant/60 pt-gutter-sm"
      >
        <span className="font-mono text-mono-sm text-on-surface-variant uppercase">Edition XXII</span>
        <a
          href="#advent"
          aria-label="Scroll to Advent Calendar"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-accent hover:translate-y-0.5 transition-transform duration-state-change focus-visible:outline-2 focus-visible:outline-accent rounded"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            south
          </span>
        </a>
      </motion.div>
    </section>
  );
};
