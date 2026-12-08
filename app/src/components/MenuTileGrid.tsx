import { Minus, Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import type { CopyBundle } from '../i18n/dictionary';
import { formatRm, type CustomQuantityItem } from '../lib/money';
import type { Language, MenuPreset } from '../types';
import { EditMenuModal } from './EditMenuModal';

interface MenuTileGridProps {
  presets: readonly MenuPreset[];
  quantities: Record<string, number>;
  language: Language;
  copy: CopyBundle;
  customItem: CustomQuantityItem;
  onChangeQuantity: (preset: MenuPreset, delta: 1 | -1) => void;
  onChangeCustomItem: (next: CustomQuantityItem) => void;
  onAddPreset: (input: { name: string; price: number }) => void;
  onUpdatePreset: (
    presetId: string,
    patch: Partial<Pick<MenuPreset, 'name' | 'price' | 'available'>>,
  ) => void;
  onRemovePreset: (presetId: string) => void;
}

/**
 * Zero-clutter 1-tap menu tiles with Edit Menu modal and compact + Custom Item link.
 */
export function MenuTileGrid({
  presets,
  quantities,
  language,
  copy,
  customItem,
  onChangeQuantity,
  onChangeCustomItem,
  onAddPreset,
  onUpdatePreset,
  onRemovePreset,
}: MenuTileGridProps) {
  const bm = language === 'BM';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCustomRow, setShowCustomRow] = useState(false);

  const activePresets = presets.filter((preset) => preset.available !== false);
  const customOpen =
    showCustomRow || customItem.qty > 0 || customItem.name.trim().length > 0;

  return (
    <>
      <fieldset className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <legend className="buku-label mb-0">{copy.menu.title}</legend>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label={copy.menu.editButton}
            className="grid size-9 place-items-center rounded text-[var(--buku-ink-muted)] hover:bg-[var(--buku-cream)] hover:text-[var(--buku-ink)]"
          >
            <Pencil size={17} aria-hidden="true" />
          </button>
        </div>

        {activePresets.length === 0 ? (
          <div className="rounded-md border border-[var(--buku-border)] bg-[var(--buku-cream)] p-4 text-center space-y-2.5">
            <p className="text-base font-semibold text-[var(--buku-ink-muted)]">
              {copy.menu.empty}
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="buku-primary min-h-11 px-4 text-base"
            >
              {copy.menu.setupButton}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {activePresets.map((preset) => {
              const qty = quantities[preset.id] ?? 0;
              const active = qty > 0;
              return (
                <div
                  key={preset.id}
                  className={`relative flex min-h-20 flex-col justify-between rounded-md border transition-colors ${
                    active
                      ? 'border-2 border-[var(--buku-vermilion)] bg-[var(--buku-cream)]'
                      : 'border-[var(--buku-border)] bg-[var(--buku-card)] hover:bg-[var(--buku-cream)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(preset, 1)}
                    aria-label={`${preset.name} (${formatRm(preset.price)})${active ? `, ${qty}x` : ''}`}
                    className="flex h-full w-full flex-col items-start justify-between p-2.5 text-left"
                  >
                    <span className="pr-7 text-base font-bold leading-snug text-[var(--buku-ink)]">
                      {preset.name}
                    </span>
                    <span className="mt-1.5 text-sm font-semibold text-[var(--buku-ink-muted)] tabular-nums">
                      {formatRm(preset.price)}
                    </span>
                  </button>

                  {active && (
                    <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                      <span className="rounded bg-[#8B261D] px-1.5 py-0.5 text-xs font-extrabold text-white tabular-nums">
                        {qty}x
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeQuantity(preset, -1)}
                        aria-label={
                          bm
                            ? `Kurangkan ${preset.name}`
                            : `Decrease ${preset.name}`
                        }
                        className="grid size-7 place-items-center rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] text-[var(--buku-ink)] hover:bg-[var(--buku-button-hover)]"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div>
          <button
            type="button"
            onClick={() => {
              const nextOpen = !customOpen;
              setShowCustomRow(nextOpen);
              if (nextOpen && customItem.qty === 0) {
                onChangeCustomItem({ ...customItem, qty: 1 });
              }
            }}
            aria-expanded={customOpen}
            className="text-sm font-bold text-[var(--buku-ink)] underline underline-offset-4 hover:text-[var(--buku-vermilion)]"
          >
            {copy.menu.customPill}
          </button>
        </div>

        {customOpen && (
          <div className="rounded-md border border-[var(--buku-border)] bg-[var(--buku-cream)] p-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                maxLength={80}
                aria-label={bm ? 'Nama item lain' : 'Custom item name'}
                placeholder={copy.menu.customPlaceholder}
                value={customItem.name}
                onChange={(e) =>
                  onChangeCustomItem({ ...customItem, name: e.target.value })
                }
                className="min-h-10 min-w-0 flex-1 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-2.5 text-base text-[var(--buku-ink)]"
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
                className="min-h-10 w-24 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-2.5 text-base font-bold text-[var(--buku-ink)] tabular-nums"
              />
              <div className="flex items-center gap-1">
                {customItem.qty > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeCustomItem({
                          ...customItem,
                          qty: Math.max(0, customItem.qty - 1),
                        })
                      }
                      aria-label={
                        bm ? 'Kurangkan item lain' : 'Decrease custom item'
                      }
                      className="grid size-10 place-items-center rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] text-[var(--buku-ink)] hover:bg-[var(--buku-button-hover)]"
                    >
                      <Minus size={16} aria-hidden="true" />
                    </button>
                    <span className="min-w-7 text-center text-base font-extrabold text-[var(--buku-ink)] tabular-nums">
                      {customItem.qty}
                    </span>
                  </>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onChangeCustomItem({
                      ...customItem,
                      qty: customItem.qty + 1,
                    })
                  }
                  aria-label={bm ? 'Tambah item lain' : 'Add custom item'}
                  className="grid size-10 place-items-center rounded bg-[#8B261D] text-white hover:bg-[#6E1D16]"
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </fieldset>

      <EditMenuModal
        isOpen={isModalOpen}
        presets={presets}
        copy={copy}
        onClose={() => setIsModalOpen(false)}
        onAddPreset={onAddPreset}
        onUpdatePreset={onUpdatePreset}
        onRemovePreset={onRemovePreset}
      />
    </>
  );
}
