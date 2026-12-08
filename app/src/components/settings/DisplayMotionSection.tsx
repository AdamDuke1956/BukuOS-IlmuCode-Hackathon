import { Button } from '@astryxdesign/core/Button';
import type { CopyBundle } from '../../i18n/dictionary';
import type { Settings } from '../../types';

interface DisplayMotionSectionProps {
  settings: Settings;
  copy: CopyBundle;
  onChange: (patch: Partial<Settings>) => void;
}

export function DisplayMotionSection({ settings, copy, onChange }: DisplayMotionSectionProps) {
  const labels = copy.settings.displayMotion;

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-display-motion">
      <h3 id="settings-display-motion" className="buku-heading text-lg">{labels.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button label={labels.reduceMotion} variant={settings.reduceMotion ? 'primary' : 'secondary'}
          aria-pressed={settings.reduceMotion}
          onClick={() => onChange({ reduceMotion: !settings.reduceMotion })} />
        <Button label={labels.highContrast} variant={settings.highContrast ? 'primary' : 'secondary'}
          aria-pressed={settings.highContrast}
          onClick={() => onChange({ highContrast: !settings.highContrast })} />
        <Button label={labels.underlineLinks} variant={settings.underlineLinks ? 'primary' : 'secondary'}
          aria-pressed={settings.underlineLinks}
          onClick={() => onChange({ underlineLinks: !settings.underlineLinks })} />
        <Button label={labels.textSpacing} variant={settings.textSpacing ? 'primary' : 'secondary'}
          aria-pressed={settings.textSpacing}
          onClick={() => onChange({ textSpacing: !settings.textSpacing })} />
      </div>
    </section>
  );
}
