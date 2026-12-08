import type { CopyBundle } from '../../i18n/dictionary';
import type { BukuOsStore, Language, Settings } from '../../types';
import { AboutSection } from './AboutSection';
import { AccessibilitySection } from './AccessibilitySection';
import { AppearanceSection } from './AppearanceSection';
import { DataSection } from './DataSection';
import { DisplayMotionSection } from './DisplayMotionSection';
import { InstallSection } from './InstallSection';
import { LanguageSection } from './LanguageSection';

interface SettingsTabProps {
  language: Language;
  settings: Settings;
  store: BukuOsStore;
  copy: CopyBundle;
  onLanguageChange: (language: Language) => void;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onImportStore: (next: BukuOsStore) => void;
}

export function SettingsTab({
  language,
  settings,
  store,
  copy,
  onLanguageChange,
  onSettingsChange,
  onImportStore,
}: SettingsTabProps) {
  return (
    <section className="mx-auto grid max-w-3xl gap-4" aria-label={copy.settings.title}>
      <LanguageSection language={language} copy={copy} onChange={onLanguageChange} />
      <AppearanceSection settings={settings} copy={copy} onChange={onSettingsChange} />
      <DisplayMotionSection settings={settings} copy={copy} onChange={onSettingsChange} />
      <AccessibilitySection settings={settings} copy={copy} onChange={onSettingsChange} />
      <DataSection copy={copy} store={store} onImportStore={onImportStore} />
      <AboutSection copy={copy} />
      <InstallSection copy={copy} />
    </section>
  );
}
