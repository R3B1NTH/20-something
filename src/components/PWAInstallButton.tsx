import React, { useEffect, useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'drawer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, isInIframe, install } = usePWAInstall();
  const [guideMode, setGuideMode] = useState<'ios' | 'android' | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (!guideMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGuideMode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideMode]);

  if (isInstalled) {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    if (isIOS) {
      setGuideMode('ios');
      return;
    }
    if (isAndroid) {
      setGuideMode('android');
      return;
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  // Show when native prompt is ready, or on Android / iOS mobile devices
  if (!isInstallable && !isIOS && !isAndroid) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void handleAction()}
        aria-label="Install Twenty-Two app"
        className={
          variant === 'drawer'
            ? 'w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase tracking-wider whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent'
            : 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 py-2 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded-full font-label text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-accent'
        }
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          {isIOS && !isInstallable ? 'ios_share' : 'install_mobile'}
        </span>
        <span className="sm:hidden">{variant === 'drawer' ? 'Install App' : 'App'}</span>
        <span className="hidden sm:inline">Install App</span>
      </button>

      {guideMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          onClick={() => setGuideMode(null)}
        >
          <div
            className="bg-surface-container-low text-on-surface border border-accent/40 rounded-lg p-gutter-lg max-w-sm w-full shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-sm mb-gutter-sm">
              <div>
                <span className="font-mono text-mono-sm text-accent uppercase">
                  {guideMode === 'android' ? 'Android App' : 'iOS App'}
                </span>
                <h3 id="install-guide-title" className="font-headline text-headline-md text-on-surface mt-0.5">
                  {guideMode === 'android' ? 'Install on Android' : 'Add to Home Screen'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGuideMode(null)}
                aria-label="Close install instructions"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mt-2 -mr-2 rounded-full border border-outline-variant text-on-surface"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {guideMode === 'android' ? (
              <div className="space-y-3 mb-gutter-lg">
                {isInIframe && (
                  <p className="font-body text-body-md text-accent bg-surface-container border border-accent/30 rounded p-3">
                    Android only allows app installation when opened directly in Chrome (outside an
                    embedded preview).
                  </p>
                )}
                <ol className="font-body text-body-md text-on-surface-variant space-y-2 list-decimal list-inside">
                  <li>
                    Open this link in <strong className="text-on-surface">Google Chrome</strong> on
                    Android.
                  </li>
                  <li>
                    Tap the <strong className="text-on-surface">⋮ Menu</strong> button in Chrome&apos;s
                    top-right corner.
                  </li>
                  <li>
                    Tap <strong className="text-on-surface">Add to Home screen</strong> or{' '}
                    <strong className="text-on-surface">Install app</strong>, then confirm{' '}
                    <strong className="text-on-surface">Install</strong>.
                  </li>
                </ol>
                {isInIframe && (
                  <div className="flex flex-col gap-2 pt-1">
                    <a
                      href={typeof window !== 'undefined' ? window.location.href : '/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary-container text-on-secondary border border-accent/40 rounded font-label text-label-sm uppercase tracking-wider"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        open_in_new
                      </span>
                      <span>Open in Chrome</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopyUrl()}
                      className="min-h-[44px] w-full px-4 py-2 bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface rounded font-label text-label-sm uppercase tracking-wider"
                    >
                      {copiedUrl ? 'Link Copied' : 'Copy App Link'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <ol className="font-body text-body-md text-on-surface-variant space-y-2 mb-gutter-lg list-decimal list-inside">
                <li>
                  Tap the <strong className="text-on-surface">Share</strong> button in your Safari
                  toolbar.
                </li>
                <li>
                  Scroll down and select{' '}
                  <strong className="text-on-surface">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-on-surface">Add</strong> to launch Twenty-Two as an
                  app.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setGuideMode(null)}
              className="min-h-[44px] w-full px-4 py-2 bg-primary hover:bg-primary-container text-on-primary border border-accent/40 rounded font-label text-label-sm uppercase tracking-wider"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
};
