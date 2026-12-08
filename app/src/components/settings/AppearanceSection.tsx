import { Button } from '@astryxdesign/core/Button';
import type { CopyBundle } from '../../i18n/dictionary';
import type { Settings, ThemeMode } from '../../types';

const THEMES: ThemeMode[] = ['system', 'light', 'dark'];

interface AppearanceSectionProps {
  settings: Settings;
  copy: CopyBundle;
  onChange: (patch: Partial<Settings>) => void;
}

export function AppearanceSection({ settings, copy, onChange }: AppearanceSectionProps) {
  const labels = copy.settings.appearance;
  const labelFor = (theme: ThemeMode) => {
    if (theme === 'light') return labels.light;
    if (theme === 'dark') return labels.dark;
    return labels.system;
  };

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-appearance">
      <h3 id="settings-appearance" className="buku-heading text-lg">{labels.title}</h3>
      <div role="group" aria-label={labels.theme} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {THEMES.map((theme) => (
          <Button key={theme} label={labelFor(theme)}
            variant={settings.theme === theme ? 'primary' : 'secondary'} aria-pressed={settings.theme === theme}
            onClick={() => onChange({ theme })} />
        ))}
      </div>
    </section>
  );
}
