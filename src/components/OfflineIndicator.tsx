import React, { useEffect, useState } from 'react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 inline-flex items-center gap-2.5 rounded-md bg-surface-container-high border border-accent/50 px-4 py-2.5 font-body text-body-md text-on-surface shadow-xl"
    >
      <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
        cloud_off
      </span>
      <span>Offline Mode — Viewing cached keepsake</span>
    </div>
  );
};
