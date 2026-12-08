import { Minus, Plus } from 'lucide-react';
import type { CustomQuantityItem, QuantityPresetLike } from '../lib/money';
import type { Language } from '../types';

interface StepperButtonsProps {
  qty: number;
  label: string;
  bm: boolean;
  onDelta: (delta: 1 | -1) => void;
}

function StepperButtons({ qty, label, bm, onDelta }: StepperButtonsProps) {
  const active = qty > 0;
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      {active && (
        <>
          <button
            type="button"
            onClick={() => onDelta(-1)}
            aria-label={bm ? `Kurangkan ${label}` : `Decrease ${label}`}
            className="grid size-10 place-items-center rounded border border-[var(--buku-control-border)] bg-[var(--buku-button)] text-[var(--buku-ink)] hover:bg-[var(--buku-button-hover)]"
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <span
            className="min-w-7 text-center text-base font-extrabold text-[var(--buku-focus)] tabular-nums"
            aria-label={
              bm ? `Kuantiti ${label}: ${qty}` : `${label} quantity: ${qty}`
            }
          >
            {qty}
          </span>
        </>
      )}
      <button
        type="button"
        onClick={() => onDelta(1)}
        aria-label={bm ? `Tambah ${label}` : `Add ${label}`}
        className="grid size-10 place-items-center rounded bg-[var(--buku-maroon)] text-[var(--buku-on-maroon)] hover:bg-[#6E1D16]"
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

interface QuantityStepperListProps<T extends QuantityPresetLike> {
  presets: readonly T[];
  quantities: Record<string, number>;
  language: Language;
  legend: string;
  customItem: CustomQuantityItem;
  customNamePlaceholder: string;
  onChangeQuantity: (preset: T, delta: 1 | -1) => void;
  onChangeCustomItem: (next: CustomQuantityItem) => void;
}

/**
 * Ruled menu/cost list with +/- quantity steppers and an inline custom row.
 */
export function QuantityStepperList<T extends QuantityPresetLike>({
  presets,
  quantities,
  language,
  legend,
  customItem,
  customNamePlaceholder,
  onChangeQuantity,
  onChangeCustomItem,
}: QuantityStepperListProps<T>) {
  const bm = language === 'BM';
  const customActive = customItem.qty > 0;
  const customLabel = customItem.name.trim() || (bm ? 'Item lain' : 'Other item');

  return (
    <fieldset>
      <legend className="buku-label mb-2">{legend}</legend>
      <ul className="divide-y divide-[var(--buku-rule-line)] rounded-md border border-[var(--buku-border)] bg-[var(--buku-card)]">
        {presets.map((preset) => {
          const label = bm ? preset.labelBm : preset.labelEn;
          const qty = quantities[preset.id] ?? 0;

          return (
            <li
              key={preset.id}
              className={`flex items-center justify-between gap-3 px-3 py-2.5 ${
                qty > 0 ? 'bg-[var(--buku-cream)]' : ''
              }`}
            >
              <div className="min-w-0">
                <p className="text-base font-semibold leading-snug text-[var(--buku-ink)]">
                  {label}
                </p>
                <p className="text-sm text-[var(--buku-ink-muted)] tabular-nums">
                  RM {preset.defaultAmount}
                </p>
              </div>
              <StepperButtons
                qty={qty}
                label={label}
                bm={bm}
                onDelta={(delta) => onChangeQuantity(preset, delta)}
              />
            </li>
          );
        })}

        <li className={`px-3 py-2.5 ${customActive ? 'bg-[var(--buku-cream)]' : 'bg-[var(--buku-button)]'}`}>
          <p className="mb-1.5 text-sm font-semibold text-[var(--buku-ink-muted)]">
            {bm ? 'Lain-lain (taip sendiri)' : 'Other (type your own)'}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              maxLength={80}
              aria-label={bm ? 'Nama item lain' : 'Other item name'}
              placeholder={customNamePlaceholder}
              value={customItem.name}
              onChange={(e) =>
                onChangeCustomItem({ ...customItem, name: e.target.value })
              }
              className="min-h-10 min-w-0 flex-1 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-2.5 text-base text-[var(--buku-ink)] placeholder:text-[var(--buku-ink-muted)]"
            />
            <input
              type="text"
              inputMode="decimal"
              aria-label={bm ? 'Harga seunit (RM)' : 'Unit price (RM)'}
              placeholder="RM 0.00"
              value={customItem.unitPriceRaw}
              onChange={(e) =>
                onChangeCustomItem({
                  ...customItem,
                  unitPriceRaw: e.target.value,
                })
              }
              className="min-h-10 w-24 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-2.5 text-base font-semibold text-[var(--buku-ink)] placeholder:text-[var(--buku-ink-muted)] tabular-nums"
            />
            <StepperButtons
              qty={customItem.qty}
              label={customLabel}
              bm={bm}
              onDelta={(delta) =>
                onChangeCustomItem({
                  ...customItem,
                  qty: Math.max(0, customItem.qty + delta),
                })
              }
            />
          </div>
        </li>
      </ul>
    </fieldset>
  );
}
