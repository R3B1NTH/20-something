import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AdventCalendar } from './components/AdventCalendar';
import { ChapterSection } from './components/ChapterSection';
import { GrandReveal } from './components/GrandReveal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MemoryGallery } from './components/MemoryGallery';
import { NavigationDrawer } from './components/NavigationDrawer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { soundtrack } from './utils/soundtrack';

const SECTION_IDS = ['hero', 'advent', 'chapter-22', 'gallery', 'reveal'];

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      soundtrack.stop();
    };
  }, []);

  const handleToggleSoundtrack = () => {
    const playingNow = soundtrack.toggle();
    setIsPlaying(playingNow);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-on-surface font-body">
        <Header
          isPlaying={isPlaying}
          onToggleSoundtrack={handleToggleSoundtrack}
          onOpenMenu={() => setIsDrawerOpen(true)}
          activeSection={activeSection}
        />

        <main>
          <HeroSection />
          <AdventCalendar />
          <ChapterSection />
          <MemoryGallery />
          <GrandReveal />
        </main>

        <footer className="bg-surface-container-lowest border-t border-outline-variant/60 py-gutter-lg px-gutter-md md:px-gutter-lg">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              Edition XXII · 25.12.2026
            </span>
            <span className="font-body text-body-md text-outline">
              Crafted for Beryl&apos;s 22nd Birthday
            </span>
          </div>
        </footer>

        <NavigationDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          activeSection={activeSection}
        />

        <OfflineIndicator />
      </div>
    </MotionConfig>
  );
}
