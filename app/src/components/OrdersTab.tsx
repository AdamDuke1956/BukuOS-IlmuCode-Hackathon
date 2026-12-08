import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Share2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatDisplayDate, getFilterDates, isValidDateString } from '../lib/date';
import { filterOrders } from '../lib/ledger';
import { copyTextToClipboard, formatOrderReceipt } from '../lib/receipt';
import {
  QUICK_MENU_PRESETS,
  type CopyBundle,
  type QuickMenuPreset,
} from '../i18n/dictionary';
import {
  computeDailyOrderSummary,
  computePresetSelection,
  formatRm,
  formatRmFromSen,
  toSen,
  validateOrderInput,
  type CustomQuantityItem,
  type ValidationErrorKey,
} from '../lib/money';
import type {
  Language,
  ListDateRange,
  Order,
  OrderStatusFilter,
  PaymentState,
} from '../types';
import { ListFilterBar } from './ListFilterBar';
import { QuantityStepperList } from './QuantityStepperList';

const EMPTY_CUSTOM_ITEM: CustomQuantityItem = { name: '', unitPriceRaw: '', qty: 0 };

interface OrdersTabProps {
  language: Language;
  copy: CopyBundle;
  selectedDate: string;
  todayMyt: string;
  orders: Order[];
  onAddOrder: (order: Omit<Order, 'id'>) => void;
  onMarkPaid: (orderId: string) => void;
}

export function OrdersTab({
  language,
  copy,
  selectedDate,
  todayMyt,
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
  const [menuQuantities, setMenuQuantities] = useState<Record<string, number>>({});
  const [customMenuItem, setCustomMenuItem] = useState<CustomQuantityItem>(EMPTY_CUSTOM_ITEM);
  const [dateRange, setDateRange] = useState<ListDateRange>('day');
  const [statusFilter, setStatusFilter] = useState<OrderStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);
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
  const takingsHeading =
    selectedDate === todayMyt
      ? copy.summary.takingsLabel
      : `${copy.summary.takingsForDatePrefix} (${formatDisplayDate(selectedDate, language)})`;

  const filterDates = getFilterDates(selectedDate, dateRange);
  const filteredOrders = filterOrders(orders, {
    dates: filterDates,
    statusFilter,
    query: searchQuery,
  });
  const unpaidFiltered = filteredOrders.filter(
    (order) => order.paymentState === 'BelumBayar',
  );
  const paidFiltered = filteredOrders.filter(
    (order) => order.paymentState === 'SudahBayar',
  );
  const paidFilteredSen = paidFiltered.reduce(
    (sum, order) => sum + toSen(order.amount),
    0,
  );
  const hasActiveFilter =
    dateRange !== 'day' || statusFilter !== 'all' || searchQuery.trim().length > 0;
  const resetFilters = () => {
    setDateRange('day');
    setStatusFilter('all');
    setSearchQuery('');
  };

  const handleCopyReceipt = async (order: Order) => {
    const text = formatOrderReceipt(order, language);
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedOrderId(order.id);
      window.setTimeout(() => {
        setCopiedOrderId((current) => (current === order.id ? null : current));
      }, 2000);
    }
  };

  const openForm = () => {
    setOrderDate(selectedDate);
    setPaymentState('BelumBayar');
    setMenuQuantities({});
    setCustomMenuItem(EMPTY_CUSTOM_ITEM);
    setErrorKey(null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setMenuQuantities({});
    setCustomMenuItem(EMPTY_CUSTOM_ITEM);
    setErrorKey(null);
  };

  const syncOrderSelection = (
    nextQuantities: Record<string, number>,
    nextCustom: CustomQuantityItem,
  ) => {
    const selection = computePresetSelection(
      QUICK_MENU_PRESETS,
      nextQuantities,
      language,
      nextCustom,
    );
    setItem(selection.summaryText);
    setAmountRaw(selection.amountRaw);
  };

  const handleMenuQuantityChange = (preset: QuickMenuPreset, delta: 1 | -1) => {
    setMenuQuantities((prev) => {
      const nextQty = Math.max(0, (prev[preset.id] ?? 0) + delta);
      const next = { ...prev, [preset.id]: nextQty };
      if (nextQty === 0) delete next[preset.id];
      syncOrderSelection(next, customMenuItem);
      return next;
    });
    setErrorKey(null);
  };

  const handleCustomMenuChange = (nextCustom: CustomQuantityItem) => {
    const hadActive = customMenuItem.qty > 0 || Object.keys(menuQuantities).length > 0;
    setCustomMenuItem(nextCustom);
    if (nextCustom.qty > 0 || hadActive) {
      syncOrderSelection(menuQuantities, nextCustom);
    }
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
    setMenuQuantities({});
    setCustomMenuItem(EMPTY_CUSTOM_ITEM);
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
            <h2 id="hasil-heading" className="buku-heading">{takingsHeading}</h2>
            <span className={paidStamp}><CheckCircle2 size={15} aria-hidden="true" />{summary.paidCount} {copy.summary.paidLabel}</span>
          </div>
          <p className="buku-figure buku-double-rule">{formatRmFromSen(summary.hasilHariIniSen)}</p>
          <p className="buku-note">{copy.summary.takingsNote}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--buku-rule-line)] pt-3">
            <span className={unpaidStamp}><Clock size={15} aria-hidden="true" />{copy.summary.pendingLabel} ({summary.pendingCount})</span>
            <span className="text-base font-semibold">{copy.summary.unpaidAmountPrefix} {formatRmFromSen(summary.unpaidSen)}</span>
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
              <QuantityStepperList
                presets={QUICK_MENU_PRESETS}
                quantities={menuQuantities}
                language={language}
                legend={copy.field.quickMenuLabel}
                customItem={customMenuItem}
                customNamePlaceholder={language === 'BM' ? 'cth. Teh Ais' : 'e.g. Teh Ais'}
                onChangeQuantity={handleMenuQuantityChange}
                onChangeCustomItem={handleCustomMenuChange}
              />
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

      <div className="min-w-0 space-y-5 lg:col-span-7 lg:border-l lg:border-[var(--buku-rule-line)] lg:pl-6">
        {(orders.length > 0 || hasActiveFilter) && (
          <ListFilterBar
            copy={copy}
            searchPlaceholder={copy.filter.searchOrdersPlaceholder}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            secondaryValue={statusFilter}
            secondaryOptions={[
              { id: 'all', label: copy.filter.statusAll },
              { id: 'BelumBayar', label: copy.filter.statusUnpaid },
              { id: 'SudahBayar', label: copy.filter.statusPaid },
            ]}
            onSecondaryChange={setStatusFilter}
            searchLabel={copy.filter.searchOrdersPlaceholder}
            dateGroupLabel={language === 'BM' ? 'Julat tarikh pesanan' : 'Order date range'}
            secondaryGroupLabel={language === 'BM' ? 'Status bayaran' : 'Payment status filter'}
          />
        )}

        {orders.length === 0 ? (
          <section className="buku-ledger-card p-5 sm:p-6">
            <p>{copy.empty.noOrders}</p>
            {!isFormOpen && <button type="button" className="buku-secondary mt-3" onClick={openForm}>{copy.nav.addOrder}</button>}
          </section>
        ) : filteredOrders.length === 0 ? (
          <section role="status" className="buku-ledger-card p-5 sm:p-6">
            <p>{hasActiveFilter ? copy.filter.noMatches : copy.empty.noOrders}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {hasActiveFilter && (
                <button type="button" className="buku-secondary" onClick={resetFilters}>
                  {copy.filter.resetFilters}
                </button>
              )}
              {!isFormOpen && !hasActiveFilter && (
                <button type="button" className="buku-secondary" onClick={openForm}>
                  {copy.nav.addOrder}
                </button>
              )}
            </div>
          </section>
        ) : (
          <>
            {statusFilter !== 'SudahBayar' && (
              <section aria-labelledby="unpaid-list-heading" className="buku-ledger-card">
                <h2 id="unpaid-list-heading" className="buku-heading border-b border-[var(--buku-rule-line)] p-4 text-[var(--buku-warn-line)]">
                  {copy.summary.pendingLabel} ({unpaidFiltered.length})
                </h2>
                {unpaidFiltered.length === 0 ? (
                  <p className="p-4 text-[var(--buku-ok-ink)]">{copy.empty.allPaid}</p>
                ) : (
                  <ul className="buku-ruled-list">
                    {unpaidFiltered.map((order) => (
                      <li key={order.id} className="border-l-4 border-l-[var(--buku-warn-line)] p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-lg font-bold">{order.customerName}</p>
                            <p className="text-[var(--buku-ink-muted)]">{order.item}</p>
                            {dateRange !== 'day' && (
                              <p className="mt-0.5 text-sm font-semibold text-[var(--buku-ink-muted)]">
                                <time dateTime={order.date}>{formatDisplayDate(order.date, language)}</time>
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold tabular-nums">{formatRm(order.amount)}</p>
                            <span className={unpaidStamp}>{copy.summary.pendingLabel}</span>
                          </div>
                        </div>
                        <div className="mt-3 text-right">
                          <button type="button" onClick={() => onMarkPaid(order.id)}
                            aria-label={`${copy.action.markPaid}: ${order.customerName}, ${formatRm(order.amount)}`}
                            className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-[var(--buku-ok-line)] bg-[#166534] px-4 text-base font-bold text-white hover:bg-[#14532D] sm:w-auto">
                            {copy.action.markPaid}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}
            {statusFilter !== 'BelumBayar' && (
              <section aria-labelledby="paid-list-heading" className="buku-ledger-card">
                <div className="border-b border-[var(--buku-rule-line)] p-4">
                  <h2 id="paid-list-heading" className="buku-heading text-[var(--buku-ok-ink)]">
                    {copy.summary.paidLabel} ({paidFiltered.length})
                  </h2>
                  <p className="buku-note mt-1">{copy.summary.reconcileHint}</p>
                </div>
                {paidFiltered.length === 0 ? <p className="p-4">{copy.empty.noPaidYet}</p> : (
                  <ul className="buku-ruled-list">
                    {paidFiltered.map((order) => {
                      const isCopied = copiedOrderId === order.id;
                      const receiptUrl = `https://wa.me/?text=${encodeURIComponent(
                        formatOrderReceipt(order, language),
                      )}`;
                      return (
                        <li key={order.id} className="px-4 py-3">
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="font-bold">{order.customerName}</p>
                              <p>{order.item}</p>
                              {dateRange !== 'day' && (
                                <p className="mt-0.5 text-sm font-semibold text-[var(--buku-ink-muted)]">
                                  <time dateTime={order.date}>{formatDisplayDate(order.date, language)}</time>
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold text-[var(--buku-ok-ink)] tabular-nums">{formatRm(order.amount)}</p>
                              <span className={paidStamp}>{copy.summary.paidLabel}</span>
                            </div>
                          </div>
                          <div className="mt-2.5 flex flex-wrap justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyReceipt(order)}
                              aria-label={`${copy.receipt.copyAction}: ${order.customerName}`}
                              className="buku-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm"
                            >
                              {isCopied ? (
                                <Check size={15} aria-hidden="true" />
                              ) : (
                                <Copy size={15} aria-hidden="true" />
                              )}
                              {isCopied
                                ? copy.receipt.copiedFeedback
                                : copy.receipt.copyAction}
                            </button>
                            <a
                              href={receiptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${copy.receipt.whatsappAction}: ${order.customerName}`}
                              className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[var(--buku-ok-line)] bg-[#166534] px-3 py-1.5 text-sm font-bold text-white hover:bg-[#14532D]"
                            >
                              <Share2 size={15} aria-hidden="true" />
                              {copy.receipt.whatsappAction}
                            </a>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <p className="buku-total">{dateRange === 'day' ? takingsHeading : copy.summary.paidLabel}<strong className="buku-double-rule">{formatRmFromSen(paidFilteredSen)}</strong></p>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
