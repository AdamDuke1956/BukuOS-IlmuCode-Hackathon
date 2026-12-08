import { Switch } from '@astryxdesign/core/Switch';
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
      <div className="mt-3 space-y-4">
        <Switch label={labels.highContrast} description={labels.highContrastHint}
          value={settings.highContrast}
          onChange={(checked) => onChange({ highContrast: checked })}
          labelPosition="start" labelSpacing="spread" width="100%" />
        <Switch label={labels.reduceMotion} description={labels.reduceMotionHint}
          value={settings.reduceMotion}
          onChange={(checked) => onChange({ reduceMotion: checked })}
          labelPosition="start" labelSpacing="spread" width="100%" />
        <Switch label={labels.underlineLinks} description={labels.underlineLinksHint}
          value={settings.underlineLinks}
          onChange={(checked) => onChange({ underlineLinks: checked })}
          labelPosition="start" labelSpacing="spread" width="100%" />
        <Switch label={labels.textSpacing} description={labels.textSpacingHint}
          value={settings.textSpacing}
          onChange={(checked) => onChange({ textSpacing: checked })}
          labelPosition="start" labelSpacing="spread" width="100%" />
      </div>
    </section>
  );
}
