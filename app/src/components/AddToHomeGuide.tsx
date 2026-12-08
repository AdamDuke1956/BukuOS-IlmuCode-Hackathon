import { Button } from '@astryxdesign/core/Button';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CopyBundle } from '../i18n/dictionary';

const DISMISS_KEY = 'bukuos_addtohome_dismissed';

function isInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  const iosStandalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return standalone || iosStandalone;
}

export function AddToHomeGuide({ copy }: { copy: CopyBundle }) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return true;
    }
  });
  const [installed, setInstalled] = useState(isInstalled);

  useEffect(() => {
    const onInstalled = () => setInstalled(true);
    window.addEventListener('appinstalled', onInstalled);
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, []);

  if (dismissed || installed) return null;

  const guide = copy.addToHome;
  const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Private mode: hide for this session only.
    }
  };

  return (
    <aside className="mx-auto w-full max-w-lg px-3 pb-2 lg:max-w-6xl lg:px-5" aria-labelledby="addtohome-title">
      <div className="buku-ledger-card relative p-4">
        <Button isIconOnly label={guide.dismiss} variant="ghost" size="lg"
          className="absolute right-2 top-2"
          icon={<X size={20} aria-hidden="true" />} onClick={handleDismiss} />
        <h2 id="addtohome-title" className="buku-heading pr-10 text-lg">{guide.title}</h2>
        <p className="mt-1 text-sm leading-snug">{isIos ? guide.ios : guide.android}</p>
      </div>
    </aside>
  );
}
