import React from 'react';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  isPlaying: boolean;
  onToggleSoundtrack: () => void;
  onOpenMenu: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'advent', label: 'Advent' },
  { id: 'chapter-22', label: 'Chapter 22' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reveal', label: 'Reveal' },
];

export const Header: React.FC<HeaderProps> = ({
  isPlaying,
  onToggleSoundtrack,
  onOpenMenu,
  activeSection,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant/60">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-sm"
        >
          <span className="font-mono text-mono-sm text-accent uppercase">25.12.26</span>
          <span className="font-headline text-title-md text-on-surface">Twenty-Two</span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-label text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-accent border-accent'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Install, Soundtrack & Mobile Menu */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <PWAInstallButton variant="header" />

          <button
            type="button"
            onClick={onToggleSoundtrack}
            aria-label={isPlaying ? 'Pause celebration soundtrack' : 'Play celebration soundtrack'}
            aria-pressed={isPlaying}
            className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] md:px-4 md:gap-2 border rounded-full transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
              isPlaying
                ? 'bg-primary/25 text-accent border-accent/70'
                : 'bg-surface-container text-accent border-outline-variant hover:border-accent/50'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isPlaying ? 'graphic_eq' : 'music_note'}
            </span>
            <span className="hidden md:inline font-label text-label-sm uppercase whitespace-nowrap">
              {isPlaying ? 'Playing' : 'Soundtrack'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] bg-surface-container text-on-surface border border-outline-variant rounded-full hover:border-accent/50 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
