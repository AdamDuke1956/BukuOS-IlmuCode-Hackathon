import { Button } from '@astryxdesign/core/Button';
import type { CopyBundle } from '../../i18n/dictionary';
import type { Language } from '../../types';

interface LanguageSectionProps {
  language: Language;
  copy: CopyBundle;
  onChange: (language: Language) => void;
}

export function LanguageSection({ language, copy, onChange }: LanguageSectionProps) {
  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-language">
      <h3 id="settings-language" className="buku-heading text-lg">{copy.settings.language.title}</h3>
      <div role="group" aria-label={copy.settings.language.title} className="mt-3 flex flex-wrap gap-2">
        {(['BM', 'EN'] as const).map((lang) => (
          <Button key={lang} label={lang === 'BM' ? copy.settings.language.bm : copy.settings.language.en}
            variant={language === lang ? 'primary' : 'secondary'} aria-pressed={language === lang}
            className="flex-1"
            onClick={() => onChange(lang)} />
        ))}
      </div>
    </section>
  );
}
