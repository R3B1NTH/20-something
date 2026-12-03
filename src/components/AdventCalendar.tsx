import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ADVENT_DOORS, AdventDoor } from '../data/celebrationData';
import { soundtrack } from '../utils/soundtrack';

const OPENED_STORAGE_KEY = 'twenty-two-opened-doors';
const FAVORITES_STORAGE_KEY = 'twenty-two-favorite-doors';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function getCurrentDecemberDay(): number {
  const now = new Date();
  if (now.getFullYear() === 2026 && now.getMonth() === 11) {
    return now.getDate();
  }
  if (now.getFullYear() > 2026) {
    return 25;
  }
  return 3;
}

export const AdventCalendar: React.FC = () => {
  const currentDecDay = useMemo(() => getCurrentDecemberDay(), []);
  const [previewMode, setPreviewMode] = useState(false);
  const [selectedDoor, setSelectedDoor] = useState<AdventDoor | null>(null);
  const [lockedDoorPrompt, setLockedDoorPrompt] = useState<AdventDoor | null>(null);
  const [flippingDay, setFlippingDay] = useState<number | null>(null);

  const [openedDoors, setOpenedDoors] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(OPENED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  const [favoriteDoors, setFavoriteDoors] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(OPENED_STORAGE_KEY, JSON.stringify(openedDoors));
    } catch {
      // Ignore storage quota issues
    }
  }, [openedDoors]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteDoors));
    } catch {
      // Ignore storage quota issues
    }
  }, [favoriteDoors]);

  useEffect(() => {
    if (!selectedDoor && !lockedDoorPrompt) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDoor(null);
        setLockedDoorPrompt(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedDoor, lockedDoorPrompt]);

  const isDoorUnlocked = (day: number) => previewMode || day <= currentDecDay;

  const openDoor = (door: AdventDoor) => {
    soundtrack.playDoorChime(door.day === 25);
    setFlippingDay(door.day);
    if (!openedDoors.includes(door.day)) {
      setOpenedDoors((prev) => [...prev, door.day]);
    }
    window.setTimeout(() => {
      setSelectedDoor(door);
      setFlippingDay(null);
    }, 240);
  };

  const handleDoorClick = (door: AdventDoor) => {
    if (!isDoorUnlocked(door.day)) {
      setLockedDoorPrompt(door);
      return;
    }
    openDoor(door);
  };

  const handleUnlockAndOpen = () => {
    if (!lockedDoorPrompt) return;
    const doorToOpen = lockedDoorPrompt;
    setPreviewMode(true);
    setLockedDoorPrompt(null);
    openDoor(doorToOpen);
  };

  const toggleFavorite = (day: number) => {
    setFavoriteDoors((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const navigateModalDoor = (direction: -1 | 1) => {
    if (!selectedDoor) return;
    const nextDay = selectedDoor.day + direction;
    if (nextDay < 1 || nextDay > 25) return;
    if (!isDoorUnlocked(nextDay)) return;
    const nextDoor = ADVENT_DOORS.find((d) => d.day === nextDay);
    if (nextDoor) {
      openDoor(nextDoor);
    }
  };

  return (
    <section
      id="advent"
      className="py-16 md:py-24 px-gutter-md md:px-gutter-lg border-t border-outline-variant/60"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-gutter-sm mb-gutter-lg"
        >
          <span className="font-mono text-mono-sm text-accent uppercase tracking-widest">
            01 — 25 December
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            The Advent Calendar
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            Tap any unlocked door to reveal a surprise, or toggle Preview Mode to test all 25 doors.
          </p>

          {/* Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm bg-surface-container-low border border-outline-variant rounded p-gutter-sm md:px-gutter-md mt-gutter-xs">
            <div className="flex items-center gap-2 font-mono text-mono-sm text-on-surface-variant">
              <span className={previewMode ? 'text-accent' : ''}>
                {previewMode ? 'All 25 Doors Unlocked' : 'Calendar Lock Active'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-outline">{openedDoors.length}/25 Opened</span>
            </div>

            <button
              type="button"
              onClick={() => setPreviewMode((prev) => !prev)}
              className="min-h-[44px] px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest border border-accent/40 text-accent rounded font-label text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
            >
              {previewMode ? 'Lock Future' : 'Unlock All'}
            </button>
          </div>
        </motion.div>

        {/* 25-Door Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-gutter-sm md:gap-gutter-md">
          {ADVENT_DOORS.map((door, index) => {
            const unlocked = isDoorUnlocked(door.day);
            const isOpened = openedDoors.includes(door.day);
            const isFav = favoriteDoors.includes(door.day);
            const isBirthday = door.day === 25;
            const isFlipping = flippingDay === door.day;

            return (
              <motion.div
                key={door.day}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.02, 0.35),
                  ease: EASE_OUT_EXPO,
                }}
                className={`perspective-1000 door-card ${isFlipping ? 'is-open' : ''} ${
                  isBirthday ? 'col-span-2 sm:col-span-3 md:col-span-5' : ''
                }`}
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleDoorClick(door)}
                  aria-label={
                    unlocked
                      ? `Door ${door.day}: ${door.title}${isOpened ? ' (Opened)' : ''}`
                      : `Door ${door.day}: Locked until December ${door.day}`
                  }
                  className={`door-card-inner w-full border rounded p-gutter-md text-left flex flex-col justify-between transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
                    isBirthday ? 'min-h-[116px] md:min-h-[132px]' : 'min-h-[108px] md:min-h-[124px]'
                  } ${
                    isBirthday
                      ? 'bg-primary hover:bg-primary-container border-accent/70'
                      : unlocked
                        ? isOpened
                          ? 'bg-secondary/85 hover:bg-secondary border-accent/60'
                          : 'bg-secondary/65 hover:bg-secondary/80 border-accent/40'
                        : 'bg-surface-container-low hover:bg-surface-container border-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-mono-lg text-accent tabular-nums">
                      {String(door.day).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isFav && (
                        <span
                          className="material-symbols-outlined text-title-md text-accent"
                          aria-label="Saved keepsake"
                        >
                          bookmark
                        </span>
                      )}
                      <span
                        className={`material-symbols-outlined text-title-md ${
                          unlocked ? 'text-accent' : 'text-outline'
                        }`}
                        aria-hidden="true"
                      >
                        {isBirthday
                          ? 'celebration'
                          : unlocked
                            ? isOpened
                              ? 'drafts'
                              : 'lock_open'
                            : 'lock'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 w-full pt-2">
                    <span
                      className={`font-label text-label-sm uppercase truncate ${
                        isBirthday ? 'text-on-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {isBirthday
                        ? 'Grand Reveal'
                        : unlocked
                          ? isOpened
                            ? door.title
                            : 'Tap to Open'
                          : `Dec ${door.day}`}
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Unlocked Advent Surprise Modal */}
      <AnimatePresence>
        {selectedDoor && (
          <motion.div
            key="advent-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="m-advent-title"
            onClick={() => setSelectedDoor(null)}
          >
            <motion.div
              key={selectedDoor.day}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="bg-surface-container-low text-on-surface border border-accent/40 rounded-lg p-gutter-lg max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="flex items-start justify-between gap-gutter-sm mb-gutter-md">
                <div>
                  <div className="flex items-center gap-2 font-mono text-mono-sm text-accent uppercase">
                    <span>{selectedDoor.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedDoor.category}</span>
                  </div>
                  <h3 id="m-advent-title" className="font-headline text-headline-md text-on-surface mt-1">
                    {selectedDoor.day === 25
                      ? `Door 25 — ${selectedDoor.title}`
                      : `Door ${String(selectedDoor.day).padStart(2, '0')} · ${selectedDoor.title}`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDoor(null)}
                  aria-label="Close surprise"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mt-2 -mr-2 rounded-full border border-outline-variant text-on-surface hover:border-accent/60 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </header>

              <p className="font-body text-body-md text-on-surface-variant leading-relaxed mb-gutter-md">
                {selectedDoor.message}
              </p>

              <div className="bg-surface-container border border-outline-variant rounded p-gutter-md mb-gutter-md">
                <p className="font-mono text-mono-sm text-accent uppercase mb-1">Daily Keepsake</p>
                <p className="font-body text-body-md text-on-surface">{selectedDoor.keepsakeNote}</p>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant/60">
                <button
                  type="button"
                  onClick={() => toggleFavorite(selectedDoor.day)}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-3 rounded border font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent ${
                    favoriteDoors.includes(selectedDoor.day)
                      ? 'bg-primary/25 border-accent/60 text-accent'
                      : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {favoriteDoors.includes(selectedDoor.day) ? 'bookmark_added' : 'bookmark'}
                  </span>
                  <span>{favoriteDoors.includes(selectedDoor.day) ? 'Saved' : 'Save Note'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateModalDoor(-1)}
                    disabled={selectedDoor.day <= 1 || !isDoorUnlocked(selectedDoor.day - 1)}
                    aria-label="Previous door"
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded border border-outline-variant text-on-surface disabled:opacity-35 hover:border-accent/50 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModalDoor(1)}
                    disabled={selectedDoor.day >= 25 || !isDoorUnlocked(selectedDoor.day + 1)}
                    aria-label="Next door"
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded border border-outline-variant text-on-surface disabled:opacity-35 hover:border-accent/50 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Locked Door Prompt Modal */}
      <AnimatePresence>
        {lockedDoorPrompt && (
          <motion.div
            key="locked-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="locked-door-title"
            onClick={() => setLockedDoorPrompt(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="bg-surface-container-low text-on-surface border border-outline-variant rounded-lg p-gutter-lg max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-gutter-sm mb-gutter-sm">
                <div>
                  <p className="font-mono text-mono-sm text-accent uppercase">
                    {lockedDoorPrompt.dateLabel}
                  </p>
                  <h3 id="locked-door-title" className="font-headline text-headline-md text-on-surface mt-1">
                    Door {String(lockedDoorPrompt.day).padStart(2, '0')} Is Sealed
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLockedDoorPrompt(null)}
                  aria-label="Close locked door notice"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mt-2 -mr-2 rounded-full border border-outline-variant text-on-surface hover:border-accent/50"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mb-gutter-lg">
                This surprise is scheduled to unlock on December {lockedDoorPrompt.day}, 2026. Want to
                enable Preview Mode to inspect it now?
              </p>
              <div className="flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleUnlockAndOpen}
                  className="min-h-[44px] w-full px-4 py-2.5 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Unlock All &amp; Open Door {String(lockedDoorPrompt.day).padStart(2, '0')}
                </button>
                <button
                  type="button"
                  onClick={() => setLockedDoorPrompt(null)}
                  className="min-h-[44px] w-full px-4 py-2.5 bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface rounded font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change"
                >
                  Keep Calendar Locked
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
