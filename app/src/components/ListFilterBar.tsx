import { Search, X } from 'lucide-react';
import type { CopyBundle } from '../i18n/dictionary';
import type { ListDateRange } from '../types';

export interface FilterChipOption<T extends string> {
  id: T;
  label: string;
}

interface ListFilterBarProps<T extends string> {
  copy: CopyBundle;
  searchPlaceholder: string;
  query: string;
  onQueryChange: (next: string) => void;
  dateRange: ListDateRange;
  onDateRangeChange: (next: ListDateRange) => void;
  secondaryValue: T;
  secondaryOptions: readonly FilterChipOption<T>[];
  onSecondaryChange: (next: T) => void;
  searchLabel: string;
  dateGroupLabel: string;
  secondaryGroupLabel: string;
}

/**
 * Shared instant search, date-range chips, and status/category filter bar.
 */
export function ListFilterBar<T extends string>({
  copy,
  searchPlaceholder,
  query,
  onQueryChange,
  dateRange,
  onDateRangeChange,
  secondaryValue,
  secondaryOptions,
  onSecondaryChange,
  searchLabel,
  dateGroupLabel,
  secondaryGroupLabel,
}: ListFilterBarProps<T>) {
  const dateOptions: FilterChipOption<ListDateRange>[] = [
    { id: 'day', label: copy.filter.rangeDay },
    { id: 'week', label: copy.filter.rangeWeek },
    { id: 'month', label: copy.filter.rangeMonth },
  ];

  return (
    <div className="buku-ledger-card space-y-3 p-3.5 sm:p-4">
      <div className="relative">
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--buku-ink-muted)]"
        />
        <input
          type="search"
          aria-label={searchLabel}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="buku-input pl-10 pr-11"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label={copy.filter.clearSearch}
            className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded text-[var(--buku-ink-muted)] hover:bg-[var(--buku-button-hover)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={dateGroupLabel}>
        {dateOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={dateRange === opt.id}
            onClick={() => onDateRangeChange(opt.id)}
            className="buku-choice px-3 py-1.5"
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={secondaryGroupLabel}>
        {secondaryOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={secondaryValue === opt.id}
            onClick={() => onSecondaryChange(opt.id)}
            className="buku-choice px-3 py-1.5"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
