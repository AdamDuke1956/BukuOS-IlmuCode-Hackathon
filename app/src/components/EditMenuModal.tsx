import { Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CopyBundle } from '../i18n/dictionary';
import { parseRmAmount } from '../lib/money';
import type { MenuPreset } from '../types';

interface EditMenuModalProps {
  isOpen: boolean;
  presets: readonly MenuPreset[];
  copy: CopyBundle;
  onClose: () => void;
  onAddPreset: (input: { name: string; price: number }) => void;
  onUpdatePreset: (
    presetId: string,
    patch: Partial<Pick<MenuPreset, 'name' | 'price' | 'available'>>,
  ) => void;
  onRemovePreset: (presetId: string) => void;
}

interface PresetRowProps {
  preset: MenuPreset;
  copy: CopyBundle;
  onUpdate: (
    presetId: string,
    patch: Partial<Pick<MenuPreset, 'name' | 'price' | 'available'>>,
  ) => void;
  onRemove: (presetId: string) => void;
}

function PresetRow({ preset, copy, onUpdate, onRemove }: PresetRowProps) {
  const [name, setName] = useState(preset.name);
  const [priceRaw, setPriceRaw] = useState(preset.price.toFixed(2));
  const available = preset.available !== false;

  useEffect(() => {
    setName(preset.name);
    setPriceRaw(preset.price.toFixed(2));
  }, [preset.name, preset.price]);

  const commitName = () => {
    const trimmed = name.trim();
    if (trimmed && trimmed !== preset.name) {
      onUpdate(preset.id, { name: trimmed });
    } else {
      setName(preset.name);
    }
  };

  const commitPrice = () => {
    const parsed = parseRmAmount(priceRaw);
    if (parsed.ok) {
      onUpdate(preset.id, { price: parsed.amount });
      setPriceRaw(parsed.amount.toFixed(2));
    } else {
      setPriceRaw(preset.price.toFixed(2));
    }
  };

  return (
    <li className="flex flex-wrap items-center gap-2 py-2.5">
      <input
        type="text"
        maxLength={80}
        aria-label={copy.field.item}
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={commitName}
        className="min-h-11 min-w-0 flex-1 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-2.5 text-base font-semibold text-[var(--buku-ink)]"
      />
      <input
        type="text"
        inputMode="decimal"
        aria-label={copy.field.amount}
        value={priceRaw}
        onChange={(e) => setPriceRaw(e.target.value)}
        onBlur={commitPrice}
        className="min-h-11 w-24 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-2.5 text-base font-bold text-[var(--buku-ink)] tabular-nums"
      />
      <button
        type="button"
        aria-pressed={available}
        onClick={() => onUpdate(preset.id, { available: !available })}
        className={`min-h-11 rounded border px-2.5 text-xs font-bold ${
          available
            ? 'border-[var(--buku-ok-line)] bg-[var(--buku-ok-bg)] text-[var(--buku-ok-ink)]'
            : 'border-[var(--buku-control-border)] bg-[var(--buku-cream)] text-[var(--buku-ink-muted)]'
        }`}
      >
        {available ? copy.menu.availableLabel : copy.menu.soldOutLabel}
      </button>
      <button
        type="button"
        onClick={() => onRemove(preset.id)}
        aria-label={`${copy.menu.removeAria}: ${preset.name}`}
        className="grid size-11 shrink-0 place-items-center rounded border border-transparent text-[var(--buku-danger-ink)] hover:border-[var(--buku-danger-line)] hover:bg-[var(--buku-danger-bg)]"
      >
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </li>
  );
}

/**
 * Modal for managing saved seller menu presets without cluttering OrdersTab.
 */
export function EditMenuModal({
  isOpen,
  presets,
  copy,
  onClose,
  onAddPreset,
  onUpdatePreset,
  onRemovePreset,
}: EditMenuModalProps) {
  const [newName, setNewName] = useState('');
  const [newPriceRaw, setNewPriceRaw] = useState('');
  const [addError, setAddError] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    nameInputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdd = () => {
    const trimmed = newName.trim();
    const parsed = parseRmAmount(newPriceRaw);
    if (!trimmed || !parsed.ok) {
      setAddError(true);
      return;
    }
    onAddPreset({ name: trimmed, price: parsed.amount });
    setNewName('');
    setNewPriceRaw('');
    setAddError(false);
    nameInputRef.current?.focus();
  };

  const handleAddKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAdd();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-menu-modal-title"
        className="buku-ledger-card flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden bg-[var(--buku-card)] shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--buku-rule-line)] px-4 py-3">
          <h2 id="edit-menu-modal-title" className="buku-heading">
            {copy.menu.editButton}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.menu.doneButton}
            className="grid size-11 place-items-center rounded text-[var(--buku-ink-muted)] hover:bg-[var(--buku-cream)]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[var(--buku-rule-line)] bg-[var(--buku-cream)] p-4 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={nameInputRef}
              type="text"
              maxLength={80}
              aria-label={copy.menu.addNamePlaceholder}
              placeholder={copy.menu.addNamePlaceholder}
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                setAddError(false);
              }}
              onKeyDown={handleAddKeyDown}
              className="min-h-11 min-w-0 flex-1 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-3 text-base text-[var(--buku-ink)]"
            />
            <input
              type="text"
              inputMode="decimal"
              aria-label={copy.field.amount}
              placeholder={copy.menu.addPricePlaceholder}
              value={newPriceRaw}
              onChange={(e) => {
                setNewPriceRaw(e.target.value);
                setAddError(false);
              }}
              onKeyDown={handleAddKeyDown}
              className="min-h-11 w-24 rounded border border-[var(--buku-control-border)] bg-[var(--buku-card)] px-3 text-base font-bold text-[var(--buku-ink)] tabular-nums"
            />
            <button
              type="button"
              onClick={handleAdd}
              className="buku-primary min-h-11 px-4 py-2 text-base"
            >
              {copy.menu.addAction}
            </button>
          </div>
          {addError && (
            <p className="text-sm font-semibold text-[var(--buku-danger-ink)]">
              {copy.error.required}
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4">
          {presets.length === 0 ? (
            <p className="py-6 text-center text-[var(--buku-ink-muted)]">
              {copy.menu.empty}
            </p>
          ) : (
            <ul className="buku-ruled-list">
              {presets.map((preset) => (
                <PresetRow
                  key={preset.id}
                  preset={preset}
                  copy={copy}
                  onUpdate={onUpdatePreset}
                  onRemove={onRemovePreset}
                />
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--buku-rule-line)] bg-[var(--buku-card)] p-4">
          <button
            type="button"
            onClick={onClose}
            className="buku-primary w-full"
          >
            {copy.menu.doneButton}
          </button>
        </div>
      </div>
    </div>
  );
}
