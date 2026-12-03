import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BirthdayWish } from '../data/celebrationData';
import { soundtrack } from '../utils/soundtrack';
import { ConfettiBurst } from './ConfettiBurst';

const WISHES_STORAGE_KEY = 'twenty-two-birthday-wishes';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const GrandReveal: React.FC = () => {
  const [wishes, setWishes] = useState<BirthdayWish[]>(() => {
    try {
      const saved = localStorage.getItem(WISHES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BirthdayWish[]) : [];
    } catch {
      return [];
    }
  });

  const [author, setAuthor] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [showToastForm, setShowToastForm] = useState(false);
  const [confettiCount, setConfettiCount] = useState(0);
  const [toastFeedback, setToastFeedback] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAutoTriggeredRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishes]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAutoTriggeredRef.current) {
            hasAutoTriggeredRef.current = true;
            setConfettiCount((prev) => prev + 1);
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerCelebration = () => {
    soundtrack.playDoorChime(true);
    setToastFeedback(true);
    setConfettiCount((prev) => prev + 1);
    window.setTimeout(() => setToastFeedback(false), 3200);
  };

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newWish: BirthdayWish = {
      id: `wish-${Date.now()}`,
      author: author.trim(),
      relation: relation.trim() || 'Friend',
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setWishes((prev) => [newWish, ...prev]);
    setAuthor('');
    setRelation('');
    setMessage('');
    setShowToastForm(false);
    triggerCelebration();
  };

  return (
    <section
      ref={sectionRef}
      id="reveal"
      className="relative py-16 md:py-24 px-gutter-md md:px-gutter-lg bg-surface-container-lowest border-t border-accent/40 text-center overflow-hidden"
    >
      <ConfettiBurst triggerCount={confettiCount} />

      <div className="max-w-3xl mx-auto flex flex-col items-center gap-gutter-md">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="font-mono text-mono-sm text-accent uppercase tracking-widest"
        >
          25 December 2026
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance"
        >
          Happy 22nd Birthday, Beryl.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-2xl leading-relaxed"
        >
          May twenty-two unfold with quiet mornings, unforgettable tables filled with the people who
          know your heart best, and every dream you have patiently carried finally stepping into the
          light. Here is to twenty-two luminous years—and every chapter waiting beyond midnight.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="flex flex-col sm:flex-row items-center justify-center gap-gutter-sm pt-gutter-sm w-full sm:w-auto"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={triggerCelebration}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-primary hover:bg-primary-container text-on-primary border border-accent/50 rounded font-label text-label-lg uppercase tracking-wider whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              celebration
            </span>
            <span>{toastFeedback ? 'Cheers to Beryl!' : 'Raise a Birthday Toast'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => setShowToastForm((prev) => !prev)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-surface-container-low hover:bg-surface-container text-accent border border-accent/40 rounded font-label text-label-lg uppercase tracking-wider whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              edit_note
            </span>
            <span>{showToastForm ? 'Close Guestbook' : 'Leave a Birthday Wish'}</span>
          </motion.button>
        </motion.div>

        {/* Guestbook Form */}
        <AnimatePresence>
          {showToastForm && (
            <motion.form
              key="guestbook-form"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onSubmit={handleSubmitWish}
              className="w-full mt-gutter-md bg-surface-container-low border border-outline-variant rounded-md p-gutter-md md:p-gutter-lg text-left flex flex-col gap-gutter-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div>
                  <label htmlFor="wish-author" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                    Your Name
                  </label>
                  <input
                    id="wish-author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Name"
                    className="w-full min-h-[44px] bg-surface-container border border-outline-variant focus:border-accent rounded px-3 font-body text-body-md text-on-surface focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="wish-relation" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                    Relation
                  </label>
                  <input
                    id="wish-relation"
                    type="text"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder="e.g., Sister, Best Friend"
                    className="w-full min-h-[44px] bg-surface-container border border-outline-variant focus:border-accent rounded px-3 font-body text-body-md text-on-surface focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="wish-message" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                  Birthday Wish
                </label>
                <textarea
                  id="wish-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a birthday toast or favorite wish for Beryl..."
                  className="w-full bg-surface-container border border-outline-variant focus:border-accent rounded p-3 font-body text-body-md text-on-surface focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-gutter-sm pt-1">
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase tracking-wider"
                >
                  Sign Keepsake Book
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Saved Wishes List */}
        {wishes.length > 0 && (
          <div className="w-full mt-gutter-lg text-left grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {wishes.map((wish) => (
              <motion.article
                key={wish.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-accent">
                  <span>{wish.author}</span>
                  <span className="text-outline">
                    {wish.relation} · {wish.createdAt}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {wish.message}
                </p>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
