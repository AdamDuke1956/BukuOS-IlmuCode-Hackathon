import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { isValidDateString } from '../lib/date';
import {
  QUICK_MENU_PRESETS,
  type CopyBundle,
  type QuickMenuPreset,
} from '../i18n/dictionary';
import {
  computeDailyOrderSummary,
  formatRm,
  formatRmFromSen,
  validateOrderInput,
  type ValidationErrorKey,
} from '../lib/money';
import type { Language, Order, PaymentState } from '../types';

interface OrdersTabProps {
  language: Language;
  copy: CopyBundle;
  selectedDate: string;
  orders: Order[];
  onAddOrder: (order: Omit<Order, 'id'>) => void;
  onMarkPaid: (orderId: string) => void;
}

export function OrdersTab({
  language,
  copy,
  selectedDate,
  orders,
  onAddOrder,
  onMarkPaid,
}: OrdersTabProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [item, setItem] = useState('');
  const [amountRaw, setAmountRaw] = useState('');
  const [paymentState, setPaymentState] = useState<PaymentState>('BelumBayar');
  const [orderDate, setOrderDate] = useState(selectedDate);
  const [errorKey, setErrorKey] = useState<ValidationErrorKey | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const addOrderBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    setOrderDate(selectedDate);
  }, [selectedDate]);

  useEffect(() => {
    if (!isFormOpen) {
      if (wasOpen.current) addOrderBtnRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    nameInputRef.current?.focus({ preventScroll: true });
    nameInputRef.current?.scrollIntoView({ block: 'nearest' });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFormOpen(false);
        setErrorKey(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFormOpen]);

  const summary = computeDailyOrderSummary(orders, selectedDate);
  const totalOrdersForDate = summary.pendingCount + summary.paidCount;

  const openForm = () => {
    setOrderDate(selectedDate);
    setPaymentState('BelumBayar');
    setErrorKey(null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setErrorKey(null);
  };

  const applyQuickMenu = (preset: QuickMenuPreset) => {
    const label = language === 'BM' ? preset.labelBm : preset.labelEn;
    setItem(label);
    setAmountRaw(preset.defaultAmount);
    setErrorKey(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateOrderInput({
      customerName,
      item,
      amountRaw,
      paymentState,
      date: orderDate,
    });

    if (!validation.ok) {
      setErrorKey(validation.errorKey);
      return;
    }

    onAddOrder(validation.value);
    setCustomerName('');
    setItem('');
    setAmountRaw('');
    setPaymentState('BelumBayar');
    setErrorKey(null);
    setIsFormOpen(false);
  };

  const errorId = 'order-form-error';
  const unpaidStamp = 'buku-stamp border-[var(--buku-warn-line)] bg-[var(--buku-warn-bg)] text-[var(--buku-warn-ink)]';
  const paidStamp = 'buku-stamp border-[var(--buku-ok-line)] bg-[var(--buku-ok-bg)] text-[var(--buku-ok-ink)]';

  return (
    <div className="buku-spread">
      <div className="min-w-0 space-y-4 lg:col-span-5">
        <section aria-labelledby="hasil-heading" className="buku-ledger-card p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="hasil-heading" className="buku-heading">{copy.summary.takingsLabel}</h2>
            <span className={paidStamp}><CheckCircle2 size={15} aria-hidden="true" />{summary.paidCount} {copy.summary.paidLabel}</span>
          </div>
          <p className="buku-figure buku-double-rule">{formatRmFromSen(summary.hasilHariIniSen)}</p>
          <p className="buku-note">{copy.summary.takingsNote}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--buku-rule-line)] pt-3">
            <span className={unpaidStamp}><Clock size={15} aria-hidden="true" />{copy.summary.pendingLabel} ({summary.pendingCount})</span>
            <span className="text-sm font-semibold">{copy.summary.unpaidAmountPrefix} {formatRmFromSen(summary.unpaidSen)}</span>
          </div>
        </section>

        {!isFormOpen ? (
          <button ref={addOrderBtnRef} type="button" onClick={openForm} className="buku-primary min-h-[52px] w-full text-lg">{copy.action.addOrder}</button>
        ) : (
          <section className="buku-ledger-card p-4 sm:p-6" aria-labelledby="add-order-heading">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--buku-rule-line)] pb-3">
              <h2 id="add-order-heading" className="buku-heading">{copy.nav.addOrder}</h2>
              <button type="button" onClick={closeForm} className="buku-secondary flex items-center gap-2">
                <ArrowLeft size={16} aria-hidden="true" />{copy.nav.back}
              </button>
            </div>
            {errorKey && <div id={errorId} role="alert" className="buku-error"><AlertCircle size={20} className="shrink-0" aria-hidden="true" />{copy.error[errorKey]}</div>}
            <form onSubmit={handleSubmit} noValidate className="space-y-4" onChange={() => setErrorKey(null)}>
              <div>
                <label className="buku-label" htmlFor="order-customer-name">{copy.field.customerName} *</label>
                <input className="buku-input" id="order-customer-name" ref={nameInputRef} required maxLength={80}
                  aria-invalid={errorKey === 'required' && !customerName.trim()} aria-describedby={errorKey ? errorId : undefined}
                  value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder={copy.field.customerPlaceholder} />
              </div>
              <fieldset>
                <legend className="mb-2 text-sm font-bold">{copy.field.quickMenuLabel}</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                  {QUICK_MENU_PRESETS.map((preset) => {
                    const label = language === 'BM' ? preset.labelBm : preset.labelEn;
                    return (
                      <button key={preset.id} type="button" className="buku-choice text-left" onClick={() => applyQuickMenu(preset)}
                        aria-pressed={item === label && amountRaw === preset.defaultAmount}>
                        {label}<span className="block font-normal tabular-nums">RM {preset.defaultAmount}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div>
                <label className="buku-label" htmlFor="order-item">{copy.field.item} *</label>
                <input className="buku-input" id="order-item" maxLength={120} required
                  aria-invalid={errorKey === 'required' && !item.trim()} aria-describedby={errorKey ? errorId : undefined}
                  value={item} onChange={(e) => setItem(e.target.value)} placeholder={copy.field.itemPlaceholder} />
              </div>
              <div>
                <label className="buku-label" htmlFor="order-amount">{copy.field.amount} *</label>
                <input className="buku-input font-bold tabular-nums" id="order-amount" inputMode="decimal" required
                  aria-invalid={errorKey === 'invalidAmount'} aria-describedby={errorKey ? errorId : undefined}
                  value={amountRaw} onChange={(e) => setAmountRaw(e.target.value)} placeholder={copy.field.amountPlaceholder} />
              </div>
              <fieldset>
                <legend className="buku-label">{copy.field.paymentState}</legend>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setPaymentState('BelumBayar')} aria-pressed={paymentState === 'BelumBayar'}
                    className="buku-secondary flex min-h-12 items-center justify-center gap-2 border-2 aria-pressed:border-[var(--buku-warn-line)] aria-pressed:bg-[var(--buku-warn-bg)] aria-pressed:text-[var(--buku-warn-ink)]">
                    <Clock size={16} aria-hidden="true" />{copy.summary.pendingLabel}
                  </button>
                  <button type="button" onClick={() => setPaymentState('SudahBayar')} aria-pressed={paymentState === 'SudahBayar'}
                    className="buku-secondary flex min-h-12 items-center justify-center gap-2 border-2 aria-pressed:border-[var(--buku-ok-line)] aria-pressed:bg-[var(--buku-ok-bg)] aria-pressed:text-[var(--buku-ok-ink)]">
                    <CheckCircle2 size={16} aria-hidden="true" />{copy.summary.paidLabel}
                  </button>
                </div>
              </fieldset>
              <div>
                <label className="buku-label" htmlFor="order-date">{copy.field.date}</label>
                <input className="buku-input" id="order-date" type="date" required value={orderDate}
                  aria-invalid={errorKey === 'required' && !isValidDateString(orderDate)} aria-describedby={errorKey ? errorId : undefined}
                  onChange={(e) => setOrderDate(e.target.value)} />
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="submit" className="buku-primary grow">{copy.action.save}</button>
                <button type="button" className="buku-secondary" onClick={closeForm}>{copy.action.cancel}</button>
              </div>
            </form>
          </section>
        )}
      </div>

      <div className="min-w-0 space-y-6 lg:col-span-7 lg:border-l lg:border-[var(--buku-rule-line)] lg:pl-6">
        {totalOrdersForDate === 0 ? (
          <section className="buku-ledger-card p-5 sm:p-6">
            <p>{copy.empty.noOrders}</p>
            {!isFormOpen && <button type="button" className="buku-secondary mt-3" onClick={openForm}>{copy.nav.addOrder}</button>}
          </section>
        ) : (
          <>
            <section aria-labelledby="unpaid-list-heading">
              <h2 id="unpaid-list-heading" className="buku-heading mb-3 flex items-center gap-2">
                <Clock size={20} className="text-[var(--buku-warn-line)]" aria-hidden="true" />{copy.summary.pendingLabel} ({summary.pendingCount})
              </h2>
              {summary.unpaidOrders.length === 0 ? (
                <p className="buku-ledger-card flex items-center gap-2 p-4 text-[var(--buku-ok-ink)]">
                  <CheckCircle2 size={18} aria-hidden="true" />{copy.empty.allPaid}
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1">
                  {summary.unpaidOrders.map((order) => (
                    <li key={order.id} className="buku-ledger-card border-l-4 border-l-[var(--buku-warn-line)] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-lg font-bold">{order.customerName}</p>
                          <p className="text-[var(--buku-ink-muted)]">{order.item}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold tabular-nums">{formatRm(order.amount)}</p>
                          <span className={unpaidStamp}><Clock size={14} aria-hidden="true" />{copy.summary.pendingLabel}</span>
                        </div>
                      </div>
                      <div className="mt-3 border-t border-[var(--buku-rule-line)] pt-3 text-right">
                        <button type="button" onClick={() => onMarkPaid(order.id)}
                          aria-label={`${copy.action.markPaid}: ${order.customerName}, ${formatRm(order.amount)}`}
                          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 font-bold text-white hover:bg-[#14532D] sm:w-auto">
                          <CheckCircle2 size={18} aria-hidden="true" />{copy.action.markPaid}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section aria-labelledby="paid-list-heading" className="buku-ledger-card">
              <div className="border-b border-[var(--buku-rule-line)] p-4">
                <h2 id="paid-list-heading" className="buku-heading flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-[var(--buku-ok-line)]" aria-hidden="true" />{copy.summary.paidLabel} ({summary.paidCount})
                </h2>
                <p className="buku-note mt-1">{copy.summary.reconcileHint}</p>
              </div>
              {summary.paidOrders.length === 0 ? <p className="p-4">{copy.empty.noPaidYet}</p> : (
                <ul className="buku-ruled-list">
                  {summary.paidOrders.map((order) => (
                    <li key={order.id} className="flex items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0"><p className="font-bold">{order.customerName}</p><p>{order.item}</p></div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-[var(--buku-ok-ink)] tabular-nums">{formatRm(order.amount)}</p>
                        <span className={paidStamp}>{copy.summary.paidLabel}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <p className="buku-total">{copy.summary.takingsLabel}<strong className="buku-double-rule">{formatRmFromSen(summary.hasilHariIniSen)}</strong></p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
