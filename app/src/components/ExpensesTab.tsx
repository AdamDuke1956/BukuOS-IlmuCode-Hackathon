import {
  AlertCircle,
  Flame,
  Package,
  Receipt,
  ShoppingBasket,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { isValidDateString } from '../lib/date';
import {
  QUICK_COST_PRESETS,
  type CopyBundle,
  type QuickCostPreset,
} from '../i18n/dictionary';
import {
  EXPENSE_CATEGORIES,
  formatRm,
  formatRmFromSen,
  toSen,
  validateExpenseInput,
  type ValidationErrorKey,
} from '../lib/money';
import type { Expense, ExpenseCategory, Language } from '../types';

interface ExpensesTabProps {
  language: Language;
  copy: CopyBundle;
  selectedDate: string;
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
  expenses,
  onAddExpense,
  onDeleteExpense,
}: ExpensesTabProps) {
  const [label, setLabel] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('BahanMasak');
  const [amountRaw, setAmountRaw] = useState('');
  const [expenseDate, setExpenseDate] = useState(selectedDate);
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

  const applyPreset = (preset: QuickCostPreset) => {
    const presetLabel = language === 'BM' ? preset.labelBm : preset.labelEn;
    setLabel(presetLabel);
    setCategory(preset.category);
    setAmountRaw(preset.defaultAmount);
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
    setErrorKey(null);
  };

  const errorId = 'expense-form-error';

  return (
    <div className="buku-spread">
      <div className="min-w-0 space-y-4 lg:col-span-5">
        <section aria-labelledby="daily-cost-heading" className="buku-ledger-card p-4 sm:p-6">
          <h2 className="buku-heading" id="daily-cost-heading">{copy.expenses.dailyTotalLabel}</h2>
          <p className="buku-figure buku-double-rule text-[var(--buku-danger-ink)]">{formatRmFromSen(dailyTotalSen)}</p>
          <p className="buku-note">{copy.expenses.dailyTotalNote}</p>
        </section>

        <section aria-labelledby="expense-form-heading" className="buku-ledger-card p-4 sm:p-6">
          <h2 className="buku-heading mb-4" id="expense-form-heading">{copy.expenses.formTitle}</h2>
          <fieldset className="mb-5">
            <legend className="mb-2 text-sm font-bold">{copy.expenses.quickPresetLabel}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {QUICK_COST_PRESETS.map((preset) => {
                const name = language === 'BM' ? preset.labelBm : preset.labelEn;
                return (
                  <button key={preset.id} type="button" onClick={() => applyPreset(preset)}
                    aria-pressed={label === name && category === preset.category && amountRaw === preset.defaultAmount}
                    className="buku-choice flex flex-wrap items-baseline justify-between gap-x-2 text-left">
                    <span>{name}</span><span className="font-normal tabular-nums">RM {preset.defaultAmount}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {errorKey && <div role="alert" id={errorId} className="buku-error"><AlertCircle size={20} className="shrink-0" aria-hidden="true" />{copy.error[errorKey]}</div>}
          <form onSubmit={handleSubmit} noValidate onChange={() => setErrorKey(null)} className="space-y-4">
            <fieldset>
              <legend className="buku-label">{copy.expenses.categoryField}</legend>
              <div className="grid grid-cols-2 gap-2">
                {EXPENSE_CATEGORIES.map((cat) => (
                  <button key={cat} type="button" aria-pressed={category === cat} onClick={() => setCategory(cat)}
                    className="buku-choice inline-flex min-h-12 items-center justify-center gap-2 border-2">
                    <CategoryIcon category={cat} />{copy.expenses.categories[cat]}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label className="buku-label" htmlFor="expense-label">{copy.expenses.labelField} *</label>
              <input id="expense-label" className="buku-input" maxLength={120} required
                aria-invalid={errorKey === 'required' && !label.trim()} aria-describedby={errorKey ? errorId : undefined}
                value={label} onChange={(e) => setLabel(e.target.value)} placeholder={copy.expenses.labelPlaceholder} />
            </div>
            <div>
              <label className="buku-label" htmlFor="expense-amount">{copy.expenses.amountField} *</label>
              <input id="expense-amount" className="buku-input font-bold tabular-nums" inputMode="decimal" required
                aria-invalid={errorKey === 'invalidAmount'} aria-describedby={errorKey ? errorId : undefined}
                value={amountRaw} onChange={(e) => setAmountRaw(e.target.value)} placeholder="12.00" />
            </div>
            <div>
              <label className="buku-label" htmlFor="expense-date">{copy.field.date}</label>
              <input id="expense-date" className="buku-input" type="date" required
                aria-invalid={errorKey === 'required' && !isValidDateString(expenseDate)} aria-describedby={errorKey ? errorId : undefined}
                value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} />
            </div>
            <button type="submit" className="buku-primary w-full">{copy.action.saveExpense}</button>
          </form>
        </section>
      </div>

      <div className="min-w-0 lg:col-span-7 lg:border-l lg:border-[var(--buku-rule-line)] lg:pl-6">
        <section className="buku-ledger-card" aria-labelledby="expense-list-heading">
          <h2 id="expense-list-heading" className="buku-heading border-b border-[var(--buku-rule-line)] p-4">{copy.expenses.listTitle} ({dailyExpenses.length})</h2>
          {dailyExpenses.length === 0 ? <p className="p-4">{copy.expenses.empty}</p> : (
            <ul className="buku-ruled-list">
              {dailyExpenses.map((expense) => {
                const confirming = confirmDeleteId === expense.id;
                return (
                  <li key={expense.id} className="p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold">{expense.label}</p>
                        <p className="buku-note mt-1 flex items-center gap-2"><CategoryIcon category={expense.category} />{copy.expenses.categories[expense.category]}</p>
                      </div>
                      <strong className="text-right text-lg text-[var(--buku-danger-ink)] tabular-nums">{formatRm(expense.amount)}</strong>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                      {confirming && (
                        <button type="button" className="min-h-11 rounded-lg bg-[#991B1B] px-4 text-sm font-bold text-[#FFFDF8]"
                          aria-label={`${copy.action.deleteExpense}: ${expense.label}`}
                          onClick={() => { onDeleteExpense(expense.id); setConfirmDeleteId(null); }}>
                          {copy.action.deleteExpense}
                        </button>
                      )}
                      <button type="button" className="buku-secondary flex items-center gap-2"
                        aria-expanded={confirming} aria-label={`${confirming ? copy.action.cancel : copy.action.deleteExpense}: ${expense.label}`}
                        onClick={() => setConfirmDeleteId(confirming ? null : expense.id)}>
                        {!confirming && <Trash2 size={16} aria-hidden="true" />}
                        {confirming ? copy.action.cancel : copy.action.deleteExpense}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="buku-total">{copy.expenses.dailyTotalLabel}<strong className="buku-double-rule text-[var(--buku-danger-ink)]">{formatRmFromSen(dailyTotalSen)}</strong></p>
        </section>
      </div>
    </div>
  );
}
