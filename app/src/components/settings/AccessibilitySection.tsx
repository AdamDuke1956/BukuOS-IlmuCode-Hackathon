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
      <div role="group" aria-label={labels.textSize} className="grid grid-cols-3 gap-2">
        {TEXT_SIZES.map((size) => (
          <button key={size} type="button" className="buku-choice" aria-pressed={settings.textSize === size}
            onClick={() => onChange({ textSize: size })}>
            {sizeLabel(size)}
          </button>
        ))}
      </div>

      <p className="buku-label mt-3">{labels.font}</p>
      <div role="group" aria-label={labels.font} className="grid grid-cols-2 gap-2">
        {FONTS.map((font) => (
          <button key={font} type="button" className="buku-choice" aria-pressed={settings.font === font}
            onClick={() => onChange({ font })}>
            {fontLabel(font)}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="buku-choice" aria-pressed={settings.reduceMotion}
          onClick={() => onChange({ reduceMotion: !settings.reduceMotion })}>
          {labels.reduceMotion}
        </button>
        <button type="button" className="buku-choice" aria-pressed={settings.highContrast}
          onClick={() => onChange({ highContrast: !settings.highContrast })}>
          {labels.highContrast}
        </button>
        <button type="button" className="buku-secondary" onClick={() => onChange(DEFAULT_SETTINGS)}>
          {labels.reset}
        </button>
      </div>
    </section>
  );
}
