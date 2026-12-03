import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CHAPTER_ESSAYS } from '../data/celebrationData';

const PERSONAL_NOTE_KEY = 'twenty-two-beryl-chapter-note';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ChapterSection: React.FC = () => {
  const [personalNote, setPersonalNote] = useState<string>(() => {
    try {
      return localStorage.getItem(PERSONAL_NOTE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [draftNote, setDraftNote] = useState(personalNote);
  const [isEditingNote, setIsEditingNote] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PERSONAL_NOTE_KEY, personalNote);
    } catch {
      // Ignore storage quota issues
    }
  }, [personalNote]);

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    setPersonalNote(draftNote.trim());
    setIsEditingNote(false);
  };

  return (
    <section
      id="chapter-22"
      className="py-16 md:py-24 px-gutter-md md:px-gutter-lg bg-surface-container-lowest border-y border-outline-variant/60"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center text-center mb-gutter-lg md:mb-12"
        >
          <span className="font-display font-bold text-[104px] md:text-[136px] leading-none text-accent select-none tabular-nums">
            22
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest mt-1">
            Chapter Twenty-Two
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {CHAPTER_ESSAYS.map((essay, idx) => (
            <motion.article
              key={essay.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
                ease: EASE_OUT_EXPO,
              }}
              className={`bg-surface-container-low rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm border ${
                essay.highlighted ? 'border-accent/40' : 'border-outline-variant'
              }`}
            >
              <span className="font-mono text-mono-sm text-accent uppercase">{essay.period}</span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface text-balance">
                {essay.title}
              </h3>
              <div className="flex flex-col gap-gutter-sm">
                {essay.paragraphs.map((paragraph, index) => (
                  <p key={index} className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Personal Intention / Keepsake Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-gutter-lg bg-surface-container-low border border-outline-variant rounded-md p-gutter-md md:p-gutter-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <span className="font-mono text-mono-sm text-accent uppercase">
                Beryl&apos;s Note for Age 22
              </span>
              <h3 className="font-headline text-title-lg text-on-surface mt-1">
                Personal Intention &amp; Reflection
              </h3>
            </div>
            {!isEditingNote && (
              <button
                type="button"
                onClick={() => {
                  setDraftNote(personalNote);
                  setIsEditingNote(true);
                }}
                className="min-h-[44px] px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest border border-accent/40 text-accent rounded font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
              >
                {personalNote ? 'Edit Reflection' : 'Write a Reflection'}
              </button>
            )}
          </div>

          {isEditingNote ? (
            <form onSubmit={handleSaveNote} className="mt-gutter-md flex flex-col gap-gutter-sm">
              <label htmlFor="chapter-note-input" className="sr-only">
                Your reflection for age twenty-two
              </label>
              <textarea
                id="chapter-note-input"
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Write a promise, intention, or favorite memory from this year..."
                className="w-full bg-surface-container border border-outline-variant focus:border-accent rounded p-3 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
              />
              <div className="flex items-center justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setIsEditingNote(false)}
                  className="min-h-[44px] px-4 py-2 bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface rounded font-label text-label-sm uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase"
                >
                  Save Note
                </button>
              </div>
            </form>
          ) : (
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm leading-relaxed">
              {personalNote ||
                'Reserve a quiet line here for Beryl’s own intention as twenty-two begins.'}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
