import { Button } from '@astryxdesign/core/Button';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CopyBundle } from '../i18n/dictionary';
import {
  hasInstallPrompt,
  isInstalledPWA,
  promptInstall,
  subscribeInstallPrompt,
} from '../lib/installPrompt';

const DISMISS_KEY = 'bukuos_addtohome_dismissed';

export function AddToHomeGuide({ copy }: { copy: CopyBundle }) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return true;
    }
  });
  const [installed, setInstalled] = useState(isInstalledPWA);
  const [canInstall, setCanInstall] = useState(hasInstallPrompt);

  useEffect(() => {
    const onInstalled = () => setInstalled(true);
    const onPromptAvailable = () => setCanInstall(hasInstallPrompt());
    window.addEventListener('appinstalled', onInstalled);
    const unsubscribe = subscribeInstallPrompt(onPromptAvailable);
    return () => {
      window.removeEventListener('appinstalled', onInstalled);
      unsubscribe();
    };
  }, []);

  if (dismissed || installed) return null;

  const guide = copy.addToHome;
  const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  const persistDismissed = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Private mode: hide for this session only.
    }
  };

  const handleInstall = async () => {
    const outcome = await promptInstall();
    setCanInstall(hasInstallPrompt());
    if (outcome === 'accepted') {
      persistDismissed();
    }
  };

  return (
    <aside className="mx-auto w-full max-w-lg px-3 pb-2 lg:max-w-6xl lg:px-5" aria-labelledby="addtohome-title">
      <div className="buku-ledger-card relative p-4">
        <Button isIconOnly label={guide.dismiss} variant="ghost" size="lg"
          className="absolute right-2 top-2"
          icon={<X size={20} aria-hidden="true" />} onClick={persistDismissed} />
        <h2 id="addtohome-title" className="buku-heading pr-10 text-lg">{guide.title}</h2>
        <p className="mt-1 text-sm leading-snug">{isIos ? guide.ios : guide.android}</p>
        {canInstall && (
          <Button label={guide.installButton} variant="primary" className="mt-3"
            onClick={() => void handleInstall()} />
        )}
      </div>
    </aside>
  );
}
