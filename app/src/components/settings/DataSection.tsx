import type { CopyBundle } from '../../i18n/dictionary';

interface DataSectionProps {
  copy: CopyBundle;
}

export function DataSection({ copy }: DataSectionProps) {
  const labels = copy.settings.data;
  const pendingButton =
    'min-h-11 rounded-lg border px-3 py-2 text-sm font-bold opacity-60';
  const borderColor = { borderColor: 'var(--buku-control-border)' };

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-data">
      <h3 id="settings-data" className="buku-heading text-lg">{labels.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={pendingButton} style={borderColor} disabled aria-disabled="true">
          {labels.exportLabel}
        </button>
        <button type="button" className={pendingButton} style={borderColor} disabled aria-disabled="true">
          {labels.importLabel}
        </button>
      </div>
      <p className="buku-note mt-2">{labels.pending}</p>
    </section>
  );
}
