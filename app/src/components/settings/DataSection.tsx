import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import type { CopyBundle } from '../../i18n/dictionary';
import {
  exportJson,
  exportOrdersCsv,
  parseCsvImport,
  parseJsonImport,
} from '../../lib/exportImport';
import type { BukuOsStore, Order } from '../../types';

interface DataSectionProps {
  copy: CopyBundle;
  store: BukuOsStore;
  onImportStore: (next: BukuOsStore) => void;
}

type PendingImport =
  | { kind: 'json'; store: BukuOsStore }
  | { kind: 'csv'; orders: Order[] };

function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function DataSection({ copy, store, onImportStore }: DataSectionProps) {
  const labels = copy.settings.data;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pending, setPending] = useState<PendingImport | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setHasError(false);
    setIsDone(false);
    const text = await file.text();
    const parsed: PendingImport | null = text.trimStart().startsWith('{')
      ? (() => {
          const next = parseJsonImport(text);
          return next ? { kind: 'json', store: next } : null;
        })()
      : (() => {
          const orders = parseCsvImport(text);
          return orders ? { kind: 'csv', orders } : null;
        })();
    if (!parsed) {
      setPending(null);
      setHasError(true);
      return;
    }
    setPending(parsed);
  };

  const applyPending = () => {
    if (!pending) return;
    onImportStore(pending.kind === 'json' ? pending.store : { ...store, orders: pending.orders });
    setPending(null);
    setIsDone(true);
  };

  return (
    <section className="buku-ledger-card p-4" aria-labelledby="settings-data">
      <h3 id="settings-data" className="buku-heading text-lg">{labels.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          label={labels.exportJson}
          variant="secondary"
          onClick={() => downloadFile('buku555-backup.json', exportJson(store), 'application/json')}
        />
        <Button
          label={labels.exportCsv}
          variant="secondary"
          onClick={() => downloadFile('buku555-orders.csv', exportOrdersCsv(store.orders), 'text/csv')}
        />
        <Button
          label={labels.importLabel}
          variant="secondary"
          onClick={() => fileInputRef.current?.click()}
        />
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.csv,application/json,text/csv"
        className="sr-only"
        aria-label={labels.importLabel}
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <p className="buku-note mt-2">{labels.hint}</p>
      {hasError && (
        <p role="alert" className="buku-error mt-3">
          <AlertCircle size={20} className="shrink-0" aria-hidden="true" />
          {labels.importError}
        </p>
      )}
      {pending && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <p className="font-bold">{labels.importConfirm}</p>
          <Button label={labels.importReplace} variant="destructive" onClick={applyPending} />
          <Button label={copy.action.cancel} variant="secondary" onClick={() => setPending(null)} />
        </div>
      )}
      {isDone && (
        <p role="status" className="mt-3 flex items-center gap-2 font-semibold text-[var(--buku-ok-ink)]">
          <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
          {labels.importDone}
        </p>
      )}
    </section>
  );
}
