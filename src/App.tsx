/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

export default function App() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#07111b]">
      <iframe
        src="/assets/aistudio/cardiac-scan-horisontal__1__dbdffc60.html"
        title="Cardiac Scan - Horisontal"
        allow="hid; usb; fullscreen; web-share"
        allowFullScreen
        className="h-full w-full border-0 block"
      />

      {!isOnline && (
        <div className="fixed bottom-3 left-3 z-50 flex items-center gap-2 rounded-[3px] border border-amber-400/50 bg-[#3a2a12]/92 px-3 py-1 text-[11px] font-medium text-amber-100 shadow-lg">
          <span className="h-2 w-2 rounded-full bg-amber-300 animate-pulse" />
          Mode Offline — Data tersimpan aktif
        </div>
      )}
    </main>
  );
}
