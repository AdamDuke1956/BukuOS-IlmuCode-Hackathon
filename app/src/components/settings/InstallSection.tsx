import { Button } from '@astryxdesign/core/Button';
import { useEffect, useState } from 'react';
import type { CopyBundle } from '../../i18n/dictionary';
import {
  hasInstallPrompt,
  isInstalledPWA,
  promptInstall,
  subscribeInstallPrompt,
} from '../../lib/installPrompt';

type Platform = 'android' | 'ios';

export function InstallSection({ copy }: { copy: CopyBundle }) {
  const guide = copy.addToHome;
  const [installed, setInstalled] = useState(isInstalledPWA);
  const [canInstall, setCanInstall] = useState(hasInstallPrompt);
  const [platform, setPlatform] = useState<Platform>(() =>
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) ? 'ios' : 'android',
  );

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

  if (installed) return null;

  const steps =
    platform === 'ios'
      ? [guide.iosStep1, guide.iosStep2, guide.iosStep3]
      : [guide.androidStep1, guide.androidStep2, guide.androidStep3];

  const handleInstall = async () => {
    const outcome = await promptInstall();
    setCanInstall(hasInstallPrompt());
    if (outcome === 'accepted') {
      setInstalled(true);
    }
  };

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-install">
      <h3 id="settings-install" className="buku-heading text-lg">{guide.title}</h3>
      <div role="group" aria-label={guide.platformLabel} className="mt-3 grid grid-cols-2 gap-2">
        <Button label={guide.platformAndroid}
          variant={platform === 'android' ? 'primary' : 'secondary'}
          aria-pressed={platform === 'android'}
          onClick={() => setPlatform('android')} />
        <Button label={guide.platformIos}
          variant={platform === 'ios' ? 'primary' : 'secondary'}
          aria-pressed={platform === 'ios'}
          onClick={() => setPlatform('ios')} />
      </div>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-snug">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {canInstall && (
        <Button label={guide.installButton} variant="primary" className="mt-3"
          onClick={() => void handleInstall()} />
      )}
    </section>
  );
}
