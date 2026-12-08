import { Button } from '@astryxdesign/core/Button';
import type { CopyBundle } from '../../i18n/dictionary';

interface DataSectionProps {
  copy: CopyBundle;
}

export function DataSection({ copy }: DataSectionProps) {
  const labels = copy.settings.data;

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-data">
      <h3 id="settings-data" className="buku-heading text-lg">{labels.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button label={labels.exportLabel} variant="secondary" isDisabled />
        <Button label={labels.importLabel} variant="secondary" isDisabled />
      </div>
      <p className="buku-note mt-2">{labels.pending}</p>
    </section>
  );
}
