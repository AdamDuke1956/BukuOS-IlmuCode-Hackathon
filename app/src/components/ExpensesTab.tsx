import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import {
  AlertCircle,
  Flame,
  Package,
  Receipt,
  ShoppingBasket,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatDisplayDate, getFilterDates, isValidDateString } from '../lib/date';
import { filterExpenses } from '../lib/ledger';
import {
  QUICK_COST_PRESETS,
  type CopyBundle,
  type QuickCostPreset,
} from '../i18n/dictionary';
import {
  computePresetSelection,
  EXPENSE_CATEGORIES,
  formatRm,
  formatRmFromSen,
  toSen,
  validateExpenseInput,
  type CustomQuantityItem,
  type ValidationErrorKey,
} from '../lib/money';
import type {
  Expense,
  ExpenseCategory,
  ExpenseCategoryFilter,
  Language,
  ListDateRange,
} from '../types';
import { ListFilterBar } from './ListFilterBar';
import { QuantityStepperList } from './QuantityStepperList';

const EMPTY_CUSTOM_COST: CustomQuantityItem = { name: '', unitPriceRaw: '', qty: 0 };

interface ExpensesTabProps {
  language: Language;
  copy: CopyBundle;
  selectedDate: string;
  todayMyt: string;
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  onDeleteExpense: (expenseId: string) => void;
}

function CategoryIcon({ category }: { category: ExpenseCategory }) {
  switch (category) {
    case 'BahanMasak':
      return <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'Pembungkusan':
      return <Package className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'GasUtiliti':
      return <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'LainLain':
      return <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
}

export function ExpensesTab({
  language,
  copy,
  selectedDate,
  todayMyt,
  expenses,
  onAddExpense,
  onDeleteExpense,
}: ExpensesTabProps) {
  const [label, setLabel] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('BahanMasak');
  const [amountRaw, setAmountRaw] = useState('');
  const [expenseDate, setExpenseDate] = useState(selectedDate);
  const [costQuantities, setCostQuantities] = useState<Record<string, number>>({});
  const [customCostItem, setCustomCostItem] = useState<CustomQuantityItem>(EMPTY_CUSTOM_COST);
  const [dateRange, setDateRange] = useState<ListDateRange>('day');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [errorKey, setErrorKey] = useState<ValidationErrorKey | null>(null);

  useEffect(() => {
    setExpenseDate(selectedDate);
    setConfirmDeleteId(null);
  }, [selectedDate]);

  const dailyExpenses = expenses.filter((e) => e.date === selectedDate);
  const dailyTotalSen = dailyExpenses.reduce(
    (sum, item) => sum + toSen(item.amount),
    0,
  );
  const dailyTotalHeading =
    selectedDate === todayMyt
      ? copy.expenses.dailyTotalLabel
      : `${copy.expenses.dailyTotalForDatePrefix} (${formatDisplayDate(selectedDate, language)})`;

  const filterDates = getFilterDates(selectedDate, dateRange);
  const filteredExpenses = filterExpenses(expenses, {
    dates: filterDates,
    categoryFilter,
    query: searchQuery,
  });
  const filteredTotalSen = filteredExpenses.reduce(
    (sum, item) => sum + toSen(item.amount),
    0,
  );
  const hasActiveFilter =
    dateRange !== 'day' ||
    categoryFilter !== 'all' ||
    searchQuery.trim().length > 0;
  const resetFilters = () => {
    setDateRange('day');
    setCategoryFilter('all');
    setSearchQuery('');
  };

  const syncCostSelection = (
    nextQuantities: Record<string, number>,
    nextCustom: CustomQuantityItem,
  ) => {
    const selection = computePresetSelection(
      QUICK_COST_PRESETS,
      nextQuantities,
      language,
      nextCustom,
    );
    setLabel(selection.summaryText);
    setAmountRaw(selection.amountRaw);
  };

  const handleCostQuantityChange = (preset: QuickCostPreset, delta: 1 | -1) => {
    setCostQuantities((prev) => {
      const nextQty = Math.max(0, (prev[preset.id] ?? 0) + delta);
      const next = { ...prev, [preset.id]: nextQty };
      if (nextQty === 0) delete next[preset.id];
      syncCostSelection(next, customCostItem);
      if (delta > 0) {
        setCategory(preset.category);
      } else {
        const firstActive = QUICK_COST_PRESETS.find((p) => (next[p.id] ?? 0) > 0);
        if (firstActive) setCategory(firstActive.category);
      }
      return next;
    });
    setErrorKey(null);
  };

  const handleCustomCostChange = (nextCustom: CustomQuantityItem) => {
    const hadActive = customCostItem.qty > 0 || Object.keys(costQuantities).length > 0;
    setCustomCostItem(nextCustom);
    if (nextCustom.qty > 0 || hadActive) {
      syncCostSelection(costQuantities, nextCustom);
    }
    setErrorKey(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateExpenseInput({
      label,
      category,
      amountRaw,
      date: expenseDate,
    });

    if (!validation.ok) {
      setErrorKey(validation.errorKey);
      return;
    }

    onAddExpense(validation.value);
    setLabel('');
    setAmountRaw('');
    setCostQuantities({});
    setCustomCostItem(EMPTY_CUSTOM_COST);
    setErrorKey(null);
  };

  const errorId = 'expense-form-error';

  return (
    <div className="buku-spread">
      <div className="min-w-0 space-y-4 lg:col-span-5">
        <section aria-labelledby="daily-cost-heading" className="buku-ledger-card p-4 sm:p-6">
          <h2 className="buku-heading" id="daily-cost-heading">{dailyTotalHeading}</h2>
          <p className="buku-figure text-[var(--buku-danger-ink)]">{formatRmFromSen(dailyTotalSen)}</p>
          <p className="buku-note">{copy.expenses.dailyTotalNote}</p>
        </section>

        <section aria-labelledby="expense-form-heading" className="buku-ledger-card p-4 sm:p-6">
          <h2 className="buku-heading mb-4" id="expense-form-heading">{copy.expenses.formTitle}</h2>
          <div className="mb-5">
            <QuantityStepperList
              presets={QUICK_COST_PRESETS}
              quantities={costQuantities}
              language={language}
              legend={copy.expenses.quickPresetLabel}
              customItem={customCostItem}
              customNamePlaceholder={language === 'BM' ? 'cth. Ais batu' : 'e.g. Ice cubes'}
              onChangeQuantity={handleCostQuantityChange}
              onChangeCustomItem={handleCustomCostChange}
            />
          </div>

          {errorKey && <div role="alert" id={errorId} className="buku-error"><AlertCircle size={20} className="shrink-0" aria-hidden="true" />{copy.error[errorKey]}</div>}
          <form onSubmit={handleSubmit} noValidate onChange={() => setErrorKey(null)} className="space-y-4">
            <fieldset>
              <legend className="buku-label">{copy.expenses.categoryField}</legend>
              <div className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-2">
                {EXPENSE_CATEGORIES.map((cat) => (
                  <Button key={cat} label={copy.expenses.categories[cat]}
                    icon={<CategoryIcon category={cat} />}
                    variant={category === cat ? 'primary' : 'secondary'} aria-pressed={category === cat}
                    onClick={() => setCategory(cat)} />
                ))}
              </div>
            </fieldset>
            <TextInput label={copy.expenses.labelField} isRequired width="100%"
              value={label} onChange={(value) => setLabel(value)} placeholder={copy.expenses.labelPlaceholder}
              status={errorKey === 'required' && !label.trim() ? { type: 'error' } : undefined} />
            <TextInput label={copy.expenses.amountField} isRequired width="100%" inputMode="decimal"
              value={amountRaw} onChange={(value) => setAmountRaw(value)} placeholder="12.00"
              status={errorKey === 'invalidAmount' ? { type: 'error' } : undefined} />
            <div>
              <label className="buku-label" htmlFor="expense-date">{copy.field.date}</label>
              <input id="expense-date" className="buku-input" type="date" required
                aria-invalid={errorKey === 'required' && !isValidDateString(expenseDate)} aria-describedby={errorKey ? errorId : undefined}
                value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} />
            </div>
            <Button type="submit" label={copy.action.saveExpense} variant="primary" width="100%" />
          </form>
        </section>
      </div>

      <div className="min-w-0 space-y-5 lg:col-span-7 lg:border-l lg:border-[var(--buku-rule-line)] lg:pl-6">
        {(expenses.length > 0 || hasActiveFilter) && (
          <ListFilterBar
            copy={copy}
            searchPlaceholder={copy.filter.searchExpensesPlaceholder}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            secondaryValue={categoryFilter}
            secondaryOptions={[
              { id: 'all', label: copy.filter.statusAll },
              ...EXPENSE_CATEGORIES.map((cat) => ({
                id: cat,
                label: copy.expenses.categories[cat],
              })),
            ]}
            onSecondaryChange={setCategoryFilter}
            searchLabel={copy.filter.searchExpensesPlaceholder}
            dateGroupLabel={language === 'BM' ? 'Julat tarikh belanja' : 'Cost date range'}
            secondaryGroupLabel={language === 'BM' ? 'Kategori belanja' : 'Cost category filter'}
          />
        )}

        <section className="buku-ledger-card" aria-labelledby="expense-list-heading">
          <h2 id="expense-list-heading" className="buku-heading border-b border-[var(--buku-rule-line)] p-4">
            {copy.expenses.listTitle} ({filteredExpenses.length})
          </h2>
          {filteredExpenses.length === 0 ? (
            <div className="p-4">
              <p>{hasActiveFilter ? copy.filter.noMatches : copy.expenses.empty}</p>
              {hasActiveFilter && (
                <button type="button" className="buku-secondary mt-3" onClick={resetFilters}>
                  {copy.filter.resetFilters}
                </button>
              )}
            </div>
          ) : (
            <ul className="buku-ruled-list">
              {filteredExpenses.map((expense) => {
                const confirming = confirmDeleteId === expense.id;
                return (
                  <li key={expense.id} className="p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold">{expense.label}</p>
                        <p className="buku-note mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="inline-flex items-center gap-1.5">
                            <CategoryIcon category={expense.category} />
                            {copy.expenses.categories[expense.category]}
                          </span>
                          {dateRange !== 'day' && (
                            <span>{formatDisplayDate(expense.date, language)}</span>
                          )}
                        </p>
                      </div>
                      <strong className="text-right text-lg text-[var(--buku-danger-ink)] tabular-nums">{formatRm(expense.amount)}</strong>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                      {confirming && (
                        <Button label={`${copy.action.deleteExpense}: ${expense.label}`} variant="destructive"
                          onClick={() => { onDeleteExpense(expense.id); setConfirmDeleteId(null); }}>
                          {copy.action.deleteExpense}
                        </Button>
                      )}
                      <Button label={`${confirming ? copy.action.cancel : copy.action.deleteExpense}: ${expense.label}`}
                        variant="secondary" aria-expanded={confirming}
                        icon={!confirming ? <Trash2 size={16} aria-hidden="true" /> : undefined}
                        onClick={() => setConfirmDeleteId(confirming ? null : expense.id)}>
                        {confirming ? copy.action.cancel : copy.action.deleteExpense}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="buku-total">{dateRange === 'day' ? dailyTotalHeading : copy.expenses.listTitle}<strong className="text-[var(--buku-danger-ink)]">{formatRmFromSen(filteredTotalSen)}</strong></p>
        </section>
      </div>
    </div>
  );
}
