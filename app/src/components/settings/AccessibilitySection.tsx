import { Button } from '@astryxdesign/core/Button';
import { DEFAULT_SETTINGS } from '../../lib/settings';
import type { CopyBundle } from '../../i18n/dictionary';
import type { FontFamily, Settings, TextSize } from '../../types';

const TEXT_SIZES: TextSize[] = ['standard', 'large', 'xlarge'];
const FONTS: FontFamily[] = ['sans', 'serif'];

interface AccessibilitySectionProps {
  settings: Settings;
  copy: CopyBundle;
  onChange: (patch: Partial<Settings>) => void;
}

export function AccessibilitySection({ settings, copy, onChange }: AccessibilitySectionProps) {
  const labels = copy.settings.accessibility;
  const sizeLabel = (size: TextSize) =>
    size === 'large' ? labels.large : size === 'xlarge' ? labels.xlarge : labels.standard;
  const fontLabel = (font: FontFamily) => (font === 'serif' ? labels.serif : labels.sans);

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-accessibility">
      <h3 id="settings-accessibility" className="buku-heading text-lg">{labels.title}</h3>

      <p className="buku-label mt-3">{labels.textSize}</p>
      <div role="group" aria-label={labels.textSize} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {TEXT_SIZES.map((size) => (
          <Button key={size} label={sizeLabel(size)}
            variant={settings.textSize === size ? 'primary' : 'secondary'} aria-pressed={settings.textSize === size}
            onClick={() => onChange({ textSize: size })} />
        ))}
      </div>

      <p className="buku-label mt-3">{labels.font}</p>
      <div role="group" aria-label={labels.font} className="grid grid-cols-2 gap-2">
        {FONTS.map((font) => (
          <Button key={font} label={fontLabel(font)}
            variant={settings.font === font ? 'primary' : 'secondary'} aria-pressed={settings.font === font}
            onClick={() => onChange({ font })} />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Button label={labels.reduceMotion} variant={settings.reduceMotion ? 'primary' : 'secondary'}
          aria-pressed={settings.reduceMotion}
          onClick={() => onChange({ reduceMotion: !settings.reduceMotion })} />
        <Button label={labels.highContrast} variant={settings.highContrast ? 'primary' : 'secondary'}
          aria-pressed={settings.highContrast}
          onClick={() => onChange({ highContrast: !settings.highContrast })} />
        <Button label={labels.reset} variant="secondary" onClick={() => onChange(DEFAULT_SETTINGS)} />
      </div>
    </section>
  );
}
