import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PWAInstallButton } from './PWAInstallButton';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

const DRAWER_LINKS = [
  { href: '#hero', id: 'hero', label: 'Overview', accent: false },
  { href: '#advent', id: 'advent', label: 'Advent Calendar', accent: false },
  { href: '#chapter-22', id: 'chapter-22', label: 'Chapter 22', accent: false },
  { href: '#gallery', id: 'gallery', label: 'Memory Gallery', accent: false },
  { href: '#reveal', id: 'reveal', label: 'December 25 Reveal', accent: true },
];

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  activeSection,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="nav-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-surface/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="m-drawer-title"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface-container-lowest text-on-surface border-l border-outline-variant p-gutter-lg w-72 max-w-full min-h-screen flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <header className="flex items-center justify-between pb-gutter-md mb-gutter-lg border-b border-outline-variant">
                <h2 id="m-drawer-title" className="font-headline text-headline-md text-accent">
                  Twenty-Two
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-outline-variant text-on-surface hover:border-accent/60 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </header>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
                {DRAWER_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={onClose}
                      className={`min-h-[44px] flex items-center justify-between px-3 rounded font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent ${
                        link.accent
                          ? 'text-accent bg-primary/15 border border-accent/30 hover:bg-primary/25'
                          : isActive
                            ? 'text-accent bg-surface-container-low border border-outline-variant'
                            : 'text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span
                        className="material-symbols-outlined text-title-md opacity-70"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-outline-variant/60">
              <PWAInstallButton variant="drawer" />
              <div>
                <p className="font-mono text-mono-sm text-on-surface-variant uppercase">25.12.2026</p>
                <p className="font-body text-body-md text-outline mt-1">
                  Celebrating Beryl&apos;s 22nd Year
                </p>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
