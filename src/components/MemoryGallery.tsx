import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { INITIAL_MEMORIES, MemoryItem } from '../data/celebrationData';
import { getAllWishes, IndexedDBWish, removeWish, saveWish } from '../utils/wishesDb';

const MEMORIES_STORAGE_KEY = 'twenty-two-custom-memories';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MemoryGallery: React.FC = () => {
  const [customMemories, setCustomMemories] = useState<MemoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(MEMORIES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as MemoryItem[]) : [];
    } catch {
      return [];
    }
  });

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [location, setLocation] = useState('');
  const [story, setStory] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | undefined>(undefined);

  // IndexedDB Wishes State
  const [wishes, setWishes] = useState<IndexedDBWish[]>([]);
  const [wishesLoading, setWishesLoading] = useState(true);
  const [wishError, setWishError] = useState<string | null>(null);
  const [wishAuthor, setWishAuthor] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [isSavingWish, setIsSavingWish] = useState(false);
  const [wishSavedNotice, setWishSavedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(customMemories));
    } catch {
      // Ignore storage quota issues
    }
  }, [customMemories]);

  useEffect(() => {
    let active = true;
    getAllWishes()
      .then((items) => {
        if (active) {
          setWishes(items);
          setWishesLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setWishError('Local browser storage is unavailable in this session.');
          setWishesLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activeMemory && !isAddOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMemory(null);
        setIsAddOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeMemory, isAddOpen]);

  const allMemories = [...INITIAL_MEMORIES, ...customMemories];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !story.trim()) return;

    const newMemory: MemoryItem = {
      id: `memory-${Date.now()}`,
      title: title.trim(),
      subtitle: location.trim() || 'Shared Archive',
      dateLabel: dateLabel.trim() || 'December 2026',
      location: location.trim() || 'Personal Keepsake',
      imageUrl: uploadedImage,
      imageAlt: title.trim(),
      story: story.trim(),
      accentTone: 'ruby',
    };

    setCustomMemories((prev) => [...prev, newMemory]);
    setTitle('');
    setDateLabel('');
    setLocation('');
    setStory('');
    setUploadedImage(undefined);
    setIsAddOpen(false);
  };

  const handleDeleteCustom = (id: string) => {
    setCustomMemories((prev) => prev.filter((item) => item.id !== id));
    setActiveMemory(null);
  };

  const handleSaveWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishMessage.trim() || isSavingWish) return;
    setIsSavingWish(true);
    setWishError(null);
    try {
      const created = await saveWish(wishAuthor, wishMessage);
      setWishes((prev) => [created, ...prev]);
      setWishAuthor('');
      setWishMessage('');
      setWishSavedNotice(true);
      window.setTimeout(() => setWishSavedNotice(false), 2600);
    } catch {
      setWishError('Could not save your wish to IndexedDB.');
    } finally {
      setIsSavingWish(false);
    }
  };

  const handleDeleteWish = async (id: string) => {
    try {
      await removeWish(id);
      setWishes((prev) => prev.filter((w) => w.id !== id));
    } catch {
      setWishError('Could not remove wish.');
    }
  };

  const isCustomMemory = (id: string) => customMemories.some((m) => m.id === id);

  return (
    <section id="gallery" className="py-16 md:py-24 px-gutter-md md:px-gutter-lg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-accent uppercase tracking-widest">
              Curated Archive
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              Memory Gallery
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-surface-container-low hover:bg-surface-container border border-accent/40 text-accent rounded font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_photo_alternate
            </span>
            <span>Add Memory</span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
          {allMemories.map((memory, idx) => {
            const showFallback = !memory.imageUrl || failedImages[memory.id];
            return (
              <motion.article
                key={memory.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.58,
                  delay: (idx % 2) * 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                className="bg-surface-container-low border border-outline-variant hover:border-accent/50 rounded-md overflow-hidden transition-colors duration-state-change flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveMemory(memory)}
                  className="text-left w-full flex-1 flex flex-col focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-inset"
                >
                  {!showFallback ? (
                    <img
                      src={memory.imageUrl}
                      alt={memory.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [memory.id]: true }))
                      }
                      className="w-full h-64 md:h-72 object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-64 md:h-72 flex flex-col items-center justify-center p-gutter-lg text-center ${
                        memory.accentTone === 'emerald'
                          ? 'bg-gradient-to-br from-secondary/80 via-surface-container to-surface-container-lowest'
                          : memory.accentTone === 'ruby'
                            ? 'bg-gradient-to-br from-primary/65 via-surface-container to-surface-container-lowest'
                            : 'bg-gradient-to-br from-tertiary-container/65 via-surface-container to-surface-container-lowest'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[40px] text-accent mb-2"
                        aria-hidden="true"
                      >
                        auto_awesome
                      </span>
                      <span className="font-headline text-headline-md text-on-surface">
                        {memory.title}
                      </span>
                      <span className="font-mono text-mono-sm text-accent uppercase mt-1">
                        {memory.dateLabel}
                      </span>
                    </div>
                  )}

                  <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-1.5 w-full">
                    <div className="flex items-center gap-2 font-mono text-mono-sm text-accent">
                      <span>{memory.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-on-surface-variant">{memory.location}</span>
                    </div>
                    <h3 className="font-title text-title-md md:text-title-lg text-on-surface">
                      {memory.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {memory.subtitle}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Simple IndexedDB Wish Form & Saved Wishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="mt-gutter-xl bg-surface-container-low border border-outline-variant rounded-md p-gutter-md md:p-gutter-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-mono-sm text-accent uppercase tracking-widest">
                Memory Jar
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface mt-1">
                Leave a Short Wish
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mt-1 mb-gutter-md">
                Write a short birthday wish for Beryl—saved privately right on this device for
                offline keepsake viewing.
              </p>

              <form onSubmit={handleSaveWish} className="flex flex-col gap-gutter-sm">
                <div>
                  <label
                    htmlFor="gallery-wish-author"
                    className="block font-label text-label-sm uppercase text-on-surface-variant mb-1"
                  >
                    From (Optional)
                  </label>
                  <input
                    id="gallery-wish-author"
                    type="text"
                    maxLength={60}
                    value={wishAuthor}
                    onChange={(e) => setWishAuthor(e.target.value)}
                    placeholder="Your name"
                    className="w-full min-h-[44px] bg-surface-container border border-outline-variant focus:border-accent rounded px-3 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gallery-wish-message"
                    className="block font-label text-label-sm uppercase text-on-surface-variant mb-1"
                  >
                    Wish Message
                  </label>
                  <textarea
                    id="gallery-wish-message"
                    required
                    rows={3}
                    maxLength={280}
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    placeholder="Write a short wish for Beryl's 22nd year..."
                    className="w-full bg-surface-container border border-outline-variant focus:border-accent rounded p-3 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                  />
                </div>

                {wishError && (
                  <p role="alert" className="font-body text-body-md text-error">
                    {wishError}
                  </p>
                )}

                <div className="flex items-center justify-between gap-gutter-sm pt-1">
                  <button
                    type="submit"
                    disabled={isSavingWish}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 bg-primary hover:bg-primary-container disabled:opacity-60 text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase tracking-wider whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      bookmark_add
                    </span>
                    <span>{isSavingWish ? 'Saving...' : 'Save Wish'}</span>
                  </button>

                  {wishSavedNotice && (
                    <span className="font-mono text-mono-sm text-success">
                      Saved to device
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-outline-variant/60 pt-gutter-md lg:pt-0 lg:pl-gutter-lg">
              <div className="flex items-center justify-between mb-gutter-sm">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  Saved Wishes
                </span>
                <span className="font-mono text-mono-sm text-accent tabular-nums">
                  {wishes.length}
                </span>
              </div>

              {wishesLoading ? (
                <p className="font-body text-body-md text-outline py-4">
                  Loading saved wishes...
                </p>
              ) : wishes.length === 0 ? (
                <div className="bg-surface-container border border-outline-variant/60 rounded p-gutter-md text-on-surface-variant font-body text-body-md">
                  No wishes saved yet. Add the first short wish to Beryl&apos;s Memory Jar.
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-sm max-h-72 overflow-y-auto pr-1">
                  {wishes.map((wish) => (
                    <article
                      key={wish.id}
                      className="bg-surface-container border border-outline-variant rounded p-gutter-md flex items-start justify-between gap-gutter-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-accent">
                          <span>{wish.author}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-outline">
                            {new Date(wish.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-on-surface mt-1 break-words">
                          {wish.message}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteWish(wish.id)}
                        aria-label={`Delete wish from ${wish.author}`}
                        className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] shrink-0 text-outline hover:text-error rounded transition-colors"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          delete_outline
                        </span>
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface/90 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="memory-lightbox-title"
            onClick={() => setActiveMemory(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="bg-surface-container-low border border-accent/40 rounded-lg max-w-lg w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {activeMemory.imageUrl && !failedImages[activeMemory.id] ? (
                <img
                  src={activeMemory.imageUrl}
                  alt={activeMemory.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-80 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-primary/50 via-surface-container to-surface-container-lowest flex items-center justify-center">
                  <span className="material-symbols-outlined text-[48px] text-accent" aria-hidden="true">
                    photo_library
                  </span>
                </div>
              )}

              <div className="p-gutter-lg">
                <div className="flex items-start justify-between gap-gutter-sm mb-gutter-sm">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-mono-sm text-accent">
                      <span>{activeMemory.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeMemory.location}</span>
                    </div>
                    <h3
                      id="memory-lightbox-title"
                      className="font-headline text-headline-md text-on-surface mt-1"
                    >
                      {activeMemory.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveMemory(null)}
                    aria-label="Close memory view"
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mt-2 -mr-2 rounded-full border border-outline-variant text-on-surface hover:border-accent/60"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {activeMemory.story}
                </p>

                {isCustomMemory(activeMemory.id) && (
                  <div className="mt-gutter-md pt-gutter-sm border-t border-outline-variant/60 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDeleteCustom(activeMemory.id)}
                      className="min-h-[44px] px-3 text-error font-label text-label-sm uppercase hover:underline"
                    >
                      Remove Memory
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Memory Modal */}
      <AnimatePresence>
        {isAddOpen && (
          <motion.div
            key="add-memory-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-memory-title"
            onClick={() => setIsAddOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="bg-surface-container-low border border-accent/40 rounded-lg p-gutter-lg max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-gutter-md">
                <h3 id="add-memory-title" className="font-headline text-headline-md text-on-surface">
                  Add a Keepsake Memory
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  aria-label="Close add memory form"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-full border border-outline-variant text-on-surface"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <form onSubmit={handleAddMemory} className="flex flex-col gap-gutter-sm">
                <div>
                  <label htmlFor="mem-title" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                    Title
                  </label>
                  <input
                    id="mem-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Snowfall at Midnight"
                    className="w-full min-h-[44px] bg-surface-container border border-outline-variant focus:border-accent rounded px-3 font-body text-body-md text-on-surface focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <div>
                    <label htmlFor="mem-date" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                      Date
                    </label>
                    <input
                      id="mem-date"
                      type="text"
                      value={dateLabel}
                      onChange={(e) => setDateLabel(e.target.value)}
                      placeholder="Dec 2026"
                      className="w-full min-h-[44px] bg-surface-container border border-outline-variant focus:border-accent rounded px-3 font-body text-body-md text-on-surface focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="mem-location" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                      Place
                    </label>
                    <input
                      id="mem-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Where were you?"
                      className="w-full min-h-[44px] bg-surface-container border border-outline-variant focus:border-accent rounded px-3 font-body text-body-md text-on-surface focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mem-story" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                    Story
                  </label>
                  <textarea
                    id="mem-story"
                    required
                    rows={3}
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    placeholder="Capture the feeling of this moment..."
                    className="w-full bg-surface-container border border-outline-variant focus:border-accent rounded p-3 font-body text-body-md text-on-surface focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="mem-photo" className="block font-label text-label-sm uppercase text-on-surface-variant mb-1">
                    Optional Photo
                  </label>
                  <input
                    id="mem-photo"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full text-body-md text-on-surface-variant file:mr-3 file:py-2 file:px-3 file:rounded file:border file:border-outline-variant file:bg-surface-container-high file:text-accent file:font-label file:text-label-sm file:uppercase"
                  />
                </div>

                <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setIsAddOpen(false)}
                    className="min-h-[44px] px-4 py-2 bg-surface-container border border-outline-variant text-on-surface-variant rounded font-label text-label-sm uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase"
                  >
                    Save Memory
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
