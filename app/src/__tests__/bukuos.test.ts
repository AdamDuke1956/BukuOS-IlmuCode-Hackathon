import { describe, expect, it } from 'vitest';
import { COPY, QUICK_MENU_PRESETS } from '../i18n/dictionary';
import {
  getDateWindow,
  getFilterDates,
  getMytToday,
  isValidDateString,
  shiftDateString,
} from '../lib/date';
import {
  appendExpense,
  appendMenuPreset,
  appendOrder,
  filterExpenses,
  filterOrders,
  markOrderPaid,
  removeExpense,
  removeMenuPreset,
  updateMenuPreset,
} from '../lib/ledger';
import {
  computeDailyOrderSummary,
  computeFinancialMetrics,
  computeMenuSelection,
  computePresetSelection,
  filterOrdersByCustomer,
  formatRmFromSen,
  parseRmAmount,
  toSen,
  validateExpenseInput,
  validateOrderInput,
} from '../lib/money';
import {
  buildSampleDataset,
  clearSampleData,
  hasSampleData,
  mergeSampleData,
} from '../lib/sampleData';
import { DEFAULT_SETTINGS, sanitizeSettings } from '../lib/settings';
import {
  exportJson,
  exportOrdersCsv,
  parseCsvImport,
  parseJsonImport,
} from '../lib/exportImport';
import {
  createEmptyStore,
  DEFAULT_MENU_PRESETS,
  loadStore,
  saveStore,
  STORAGE_KEY,
  type StorageLike,
} from '../lib/storage';
import { formatOrderReceipt } from '../lib/receipt';
import type { Order } from '../types';

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();

  getItem(key: string): string | null {
    return this.map.has(key) ? (this.map.get(key) ?? null) : null;
  }

  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }

  removeItem(key: string): void {
    this.map.delete(key);
  }
}

describe('BukuOS Domain & Invariants (spec.md T1-T8)', () => {
  it('T5: uses integer sen math so RM 12.10 + RM 8.20 renders exactly RM 20.30', () => {
    const orders: Order[] = [
      {
        id: 'ord-1',
        customerName: 'Kak Ana',
        item: 'Nasi Lemak Ayam',
        amount: 12.1,
        paymentState: 'SudahBayar',
        date: '2026-12-04',
      },
      {
        id: 'ord-2',
        customerName: 'Abang Faiz',
        item: 'Kuih Seri Muka',
        amount: 8.2,
        paymentState: 'SudahBayar',
        date: '2026-12-04',
      },
    ];

    const summary = computeDailyOrderSummary(orders, '2026-12-04');
    expect(summary.hasilHariIniSen).toBe(2030);
    expect(formatRmFromSen(summary.hasilHariIniSen)).toBe('RM 20.30');

    const parsed = parseRmAmount('19.99');
    expect(parsed).toEqual({ ok: true, sen: 1999, amount: 19.99 });
    expect(toSen(19.99)).toBe(1999);
  });

  it('T1 & T2: appends orders non-destructively without overwriting duplicate customer/item', () => {
    const date = '2026-12-04';
    let orders: Order[] = [];

    orders = appendOrder(orders, {
      customerName: 'Kak Ana',
      item: 'Nasi Lemak Ayam x2',
      amount: 15,
      paymentState: 'BelumBayar',
      date,
    });

    orders = appendOrder(orders, {
      customerName: 'Kak Ana',
      item: 'Nasi Lemak Ayam x2',
      amount: 15,
      paymentState: 'BelumBayar',
      date,
    });

    expect(orders).toHaveLength(2);
    expect(orders[0].id).not.toBe(orders[1].id);

    const summary = computeDailyOrderSummary(orders, date);
    expect(summary.pendingCount).toBe(2);
    expect(summary.hasilHariIniSen).toBe(0);
    expect(summary.unpaidSen).toBe(3000);
  });

  it('T3 & T4: markOrderPaid is strictly idempotent under repeated taps', () => {
    const date = '2026-12-04';
    const initial = appendOrder([], {
      customerName: 'Puan Salmah',
      item: 'Karipap x4',
      amount: 16.5,
      paymentState: 'BelumBayar',
      date,
    });
    const targetId = initial[0].id;

    const once = markOrderPaid(initial, targetId);
    const twice = markOrderPaid(once, targetId);
    const thrice = markOrderPaid(twice, targetId);

    expect(twice).toBe(once);
    expect(thrice).toBe(once);

    const summary = computeDailyOrderSummary(thrice, date);
    expect(summary.pendingCount).toBe(0);
    expect(summary.paidCount).toBe(1);
    expect(summary.hasilHariIniSen).toBe(1650);
    expect(formatRmFromSen(summary.hasilHariIniSen)).toBe('RM 16.50');
  });

  it('T6: validates required fields, negative amounts, >2 decimals, and invalid dates', () => {
    expect(
      validateOrderInput({
        customerName: '   ',
        item: 'Nasi Lemak',
        amountRaw: '10.00',
        paymentState: 'BelumBayar',
        date: '2026-12-04',
      }),
    ).toEqual({ ok: false, errorKey: 'required' });

    expect(
      validateOrderInput({
        customerName: 'Kak Ana',
        item: 'Nasi Lemak',
        amountRaw: '-5',
        paymentState: 'BelumBayar',
        date: '2026-12-04',
      }),
    ).toEqual({ ok: false, errorKey: 'invalidAmount' });

    expect(
      validateOrderInput({
        customerName: 'Kak Ana',
        item: 'Nasi Lemak',
        amountRaw: '10.555',
        paymentState: 'BelumBayar',
        date: '2026-12-04',
      }),
    ).toEqual({ ok: false, errorKey: 'invalidAmount' });

    expect(isValidDateString('2026-02-30')).toBe(false);
    expect(
      validateExpenseInput({
        label: 'Santan',
        category: 'BahanMasak',
        amountRaw: '12.00',
        date: '2026-02-30',
      }),
    ).toEqual({ ok: false, errorKey: 'required' });
  });

  it('computes MYT (Asia/Kuala_Lumpur) calendar date accurately between 00:00 and 07:59 MYT', () => {
    // 2026-12-03 18:30 UTC === 2026-12-04 02:30 MYT (UTC+8)
    const utcLateEvening = new Date('2026-12-03T18:30:00.000Z');
    expect(getMytToday(utcLateEvening)).toBe('2026-12-04');

    // 2026-12-03 15:59 UTC === 2026-12-03 23:59 MYT
    const beforeMytMidnight = new Date('2026-12-03T15:59:00.000Z');
    expect(getMytToday(beforeMytMidnight)).toBe('2026-12-03');

    expect(shiftDateString('2026-12-01', -1)).toBe('2026-11-30');
    expect(getDateWindow('2026-12-07', 7)).toEqual([
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
      '2026-12-07',
    ]);
  });

  it('handles ROI edge cases safely: RM 0 cost (no NaN/Infinity), profit, and loss', () => {
    const date = '2026-12-04';
    const paidOrders: Order[] = [
      {
        id: 'o1',
        customerName: 'Cik Nadia',
        item: 'Kek Batik',
        amount: 50,
        paymentState: 'SudahBayar',
        date,
      },
    ];

    // Edge case 1: empty activity (cost = 0, takings = 0)
    const emptyMetrics = computeFinancialMetrics([], [], [date]);
    expect(emptyMetrics.roiPercent).toBeNull();
    expect(emptyMetrics.roiStatus).toBe('zero_activity');

    // Edge case 2: takings > 0, cost = 0 (must never return NaN or Infinity)
    const zeroCostMetrics = computeFinancialMetrics(paidOrders, [], [date]);
    expect(zeroCostMetrics.roiPercent).toBeNull();
    expect(zeroCostMetrics.roiStatus).toBe('zero_cost_positive');
    expect(zeroCostMetrics.netProfitSen).toBe(5000);

    // Case 3: profitable day (takings RM 50.00, cost RM 25.00 -> +100.0% ROI)
    let expenses = appendExpense([], {
      label: 'Bahan kek batik',
      category: 'BahanMasak',
      amount: 25,
      date,
    });
    const profitMetrics = computeFinancialMetrics(paidOrders, expenses, [date]);
    expect(profitMetrics.roiStatus).toBe('calculated');
    expect(profitMetrics.roiPercent).toBe(100);
    expect(profitMetrics.netProfitSen).toBe(2500);

    // Case 4: loss day (takings RM 50.00, cost RM 80.00 -> -RM 30.00, -37.5% ROI)
    expenses = appendExpense(expenses, {
      label: 'Tong gas & bekas',
      category: 'GasUtiliti',
      amount: 55,
      date,
    });
    const lossMetrics = computeFinancialMetrics(paidOrders, expenses, [date]);
    expect(lossMetrics.netProfitSen).toBe(-3000);
    expect(formatRmFromSen(lossMetrics.netProfitSen)).toBe('-RM 30.00');
    expect(lossMetrics.roiPercent).toBe(-37.5);

    const afterRemove = removeExpense(expenses, expenses[0].id);
    expect(afterRemove).toHaveLength(1);
  });

  it('T7: defensive storage adapter persists cleanly, strips extra fields, and survives errors', () => {
    const mem = new MemoryStorage();
    const store = createEmptyStore('EN');
    store.orders = appendOrder(store.orders, {
      customerName: 'Encik Rizal',
      item: 'Nasi Lemak Ayam x3',
      amount: 22.5,
      paymentState: 'SudahBayar',
      date: '2026-12-04',
    });

    expect(saveStore(store, mem).ok).toBe(true);
    const loaded = loadStore(mem);
    expect(loaded.storageAvailable).toBe(true);
    expect(loaded.hadError).toBe(false);
    expect(loaded.store.language).toBe('EN');
    expect(loaded.store.orders).toHaveLength(1);
    expect(Object.keys(loaded.store.orders[0]).sort()).toEqual([
      'amount',
      'customerName',
      'date',
      'id',
      'item',
      'paymentState',
    ]);

    // Corrupt JSON recovery
    mem.setItem(STORAGE_KEY, '{corrupt-json');
    const corruptLoad = loadStore(mem);
    expect(corruptLoad.hadError).toBe(true);
    expect(corruptLoad.store.orders).toEqual([]);

    // Throwing private-mode storage resilience
    const throwingStorage: StorageLike = {
      getItem() {
        throw new Error('SecurityError');
      },
      setItem() {
        throw new Error('QuotaExceededError');
      },
      removeItem() {
        throw new Error('SecurityError');
      },
    };
    const restrictedLoad = loadStore(throwingStorage);
    expect(restrictedLoad.storageAvailable).toBe(false);
    expect(restrictedLoad.hadError).toBe(true);
    expect(saveStore(store, throwingStorage).ok).toBe(false);
  });

  it('T8 & Terms 16.2: maintains BM/EN parity, zero PII in sample data, and preserves real orders on sample clear', () => {
    expect(Object.keys(COPY.BM)).toEqual(Object.keys(COPY.EN));
    expect(Object.keys(COPY.BM.search)).toEqual(Object.keys(COPY.EN.search));
    expect(COPY.BM.summary.takingsNote).toContain('bukan hasil jualan bersih');
    expect(COPY.EN.summary.takingsNote).toContain('not revenue, not profit');

    const serializedCopy = JSON.stringify(COPY);
    expect(serializedCopy.includes('\u2014')).toBe(false);

    const sample = buildSampleDataset('2026-12-07');
    const serializedSample = JSON.stringify(sample);
    // Ensure zero Malaysian phone patterns (+60 / 01x-xxxxxxx) or bank keywords
    expect(/\+?601\d|01\d-\d{6,8}/i.test(serializedSample)).toBe(false);
    expect(/maybank|cimb|touch\s*n\s*go|duitnow|account/i.test(serializedSample)).toBe(
      false,
    );

    let store = createEmptyStore('BM');
    store.orders = appendOrder(store.orders, {
      customerName: 'Pelanggan Sebenar',
      item: 'Kuih Lopes',
      amount: 6,
      paymentState: 'BelumBayar',
      date: '2026-12-07',
    });

    const merged = mergeSampleData(store, '2026-12-07');
    expect(hasSampleData(merged)).toBe(true);
    expect(merged.orders.length).toBeGreaterThan(1);

    const cleared = clearSampleData(merged);
    expect(hasSampleData(cleared)).toBe(false);
    expect(cleared.orders).toHaveLength(1);
    expect(cleared.orders[0].customerName).toBe('Pelanggan Sebenar');
  });

  it('computes multi-item quantity summary and exact sen total from presets', () => {
    const empty = computePresetSelection(QUICK_MENU_PRESETS, {}, 'EN');
    expect(empty).toEqual({ summaryText: '', totalSen: 0, amountRaw: '' });

    const multi = computePresetSelection(
      QUICK_MENU_PRESETS,
      { 'nl-ayam': 2, karipap: 1 },
      'BM',
    );
    expect(multi.summaryText).toBe('Nasi Lemak Ayam x2, Karipap');
    expect(multi.totalSen).toBe(1900);
    expect(multi.amountRaw).toBe('19.00');

    const withCustom = computePresetSelection(
      QUICK_MENU_PRESETS,
      { 'nl-ayam': 1 },
      'EN',
      { name: 'Teh Ais', unitPriceRaw: '3.50', qty: 2 },
    );
    expect(withCustom.summaryText).toBe('Nasi Lemak Ayam, Teh Ais x2');
    expect(withCustom.totalSen).toBe(1450);
    expect(withCustom.amountRaw).toBe('14.50');
  });

  it('filters orders and expenses by date range, status/category, and search query', () => {
    const dayDates = getFilterDates('2026-12-08', 'day');
    expect(dayDates).toEqual(['2026-12-08']);
    expect(getFilterDates('2026-12-08', 'week')).toHaveLength(7);
    expect(getFilterDates('2026-12-08', 'month')).toHaveLength(31);

    const orders: Order[] = [
      {
        id: '1',
        customerName: 'Kak Ana',
        item: 'Nasi Lemak Ayam',
        amount: 7.5,
        paymentState: 'BelumBayar',
        date: '2026-12-08',
      },
      {
        id: '2',
        customerName: 'Abang Faiz',
        item: 'Karipap',
        amount: 4,
        paymentState: 'SudahBayar',
        date: '2026-12-05',
      },
    ];

    expect(
      filterOrders(orders, {
        dates: getFilterDates('2026-12-08', 'week'),
        statusFilter: 'BelumBayar',
        query: 'ana',
      }),
    ).toHaveLength(1);

    expect(
      filterOrders(orders, {
        dates: getFilterDates('2026-12-08', 'week'),
        statusFilter: 'SudahBayar',
        query: 'karipap',
      }),
    ).toHaveLength(1);

    const expenses = [
      {
        id: 'e1',
        label: 'Santan & beras',
        category: 'BahanMasak' as const,
        amount: 20,
        date: '2026-12-08',
      },
      {
        id: 'e2',
        label: 'Gas masak',
        category: 'GasUtiliti' as const,
        amount: 12,
        date: '2026-12-02',
      },
    ];

    expect(
      filterExpenses(expenses, {
        dates: getFilterDates('2026-12-08', 'month'),
        categoryFilter: 'GasUtiliti',
        query: 'gas',
      }),
    ).toHaveLength(1);
  });
});

describe('Settings contract (SET-00)', () => {
  it('defaults old stores, rejects invalid values, and round-trips a saved choice', () => {
    const mem = new MemoryStorage();
    mem.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, language: 'EN', orders: [], expenses: [] }),
    );
    expect(loadStore(mem).store.settings).toEqual(DEFAULT_SETTINGS);

    expect(
      sanitizeSettings({
        theme: 'neon',
        textSize: 'huge',
        font: 'comic',
        reduceMotion: 'yes',
        highContrast: 1,
        underlineLinks: 'yes',
        textSpacing: 1,
      }),
    ).toEqual(DEFAULT_SETTINGS);
    expect(sanitizeSettings(null)).toEqual(DEFAULT_SETTINGS);

    const picked = {
      theme: 'dark' as const,
      textSize: 'xlarge' as const,
      font: 'serif' as const,
      reduceMotion: true,
      highContrast: true,
      underlineLinks: true,
      textSpacing: true,
    };
    expect(sanitizeSettings(picked)).toEqual(picked);

    const store = createEmptyStore('BM');
    store.settings = picked;
    expect(saveStore(store, mem).ok).toBe(true);
    expect(loadStore(mem).store.settings).toEqual(picked);
  });
});

describe('Export/import roundtrip (T9, ADR 0002)', () => {
  const sampleStore = () => {
    const store = createEmptyStore('EN');
    store.orders = [
      { id: 'ord-1', customerName: 'Kak Ana, Jr.', item: 'Nasi "Special" x2', amount: 15, paymentState: 'SudahBayar', date: '2026-12-08' },
      { id: 'ord-2', customerName: 'Ahmad', item: 'Kuih Seri Muka', amount: 3.5, paymentState: 'BelumBayar', date: '2026-12-07' },
    ];
    store.expenses = [
      { id: 'exp-1', label: 'Santan', category: 'BahanMasak', amount: 12, date: '2026-12-08' },
    ];
    store.settings = { ...DEFAULT_SETTINGS, theme: 'dark', font: 'serif', underlineLinks: true };
    return store;
  };

  it('JSON export then import restores the identical store', () => {
    const store = sampleStore();
    expect(parseJsonImport(exportJson(store))).toEqual(store);
  });

  it('rejects duplicate ids and invalid records all-or-nothing', () => {
    const store = sampleStore();
    const dup = JSON.parse(exportJson(store)) as { orders: unknown[] };
    dup.orders.push(dup.orders[0]);
    expect(parseJsonImport(JSON.stringify(dup))).toBeNull();

    const bad = JSON.parse(exportJson(store)) as { orders: { paymentState: string }[] };
    bad.orders[0].paymentState = 'SeparuhBayar';
    expect(parseJsonImport(JSON.stringify(bad))).toBeNull();

    expect(parseJsonImport('not json')).toBeNull();
    expect(parseJsonImport('{"version":2,"orders":[]}')).toBeNull();
  });

  it('CSV roundtrip keeps fields, states and dates with reassigned ids', () => {
    const store = sampleStore();
    const parsed = parseCsvImport(exportOrdersCsv(store.orders));
    expect(parsed).not.toBeNull();
    expect(parsed?.map(({ id: _id, ...rest }) => rest)).toEqual(
      store.orders.map(({ id: _id, ...rest }) => rest),
    );
    expect(new Set(parsed?.map((o) => o.id))).toHaveLength(store.orders.length);
  });

  it('rejects bad CSV header and bad rows', () => {
    expect(parseCsvImport('a,b,c\n1,2,3\n')).toBeNull();
    expect(
      parseCsvImport(
        'id,customerName,item,amount,paymentState,date\r\nx,Ahmad,Kuih,-3,BelumBayar,2026-12-08\r\n',
      ),
    ).toBeNull();
    expect(
      parseCsvImport(
        'id,customerName,item,amount,paymentState,date\r\nx,Ahmad,Kuih,3.00,BelumBayar,bukan-tarikh\r\n',
      ),
    ).toBeNull();
  });
});

describe('Customer order search & filter (UI-07)', () => {
  const sampleOrders: Order[] = [
    {
      id: 'ord-a',
      customerName: 'Kak Ana',
      item: 'Nasi Lemak Ayam x2',
      amount: 15,
      paymentState: 'BelumBayar',
      date: '2026-12-07',
    },
    {
      id: 'ord-b',
      customerName: 'Puan Salmah',
      item: 'Karipap x4',
      amount: 16,
      paymentState: 'SudahBayar',
      date: '2026-12-07',
    },
    {
      id: 'ord-c',
      customerName: 'Abang Hafiz',
      item: 'Kek Batik x2',
      amount: 16.5,
      paymentState: 'BelumBayar',
      date: '2026-12-05',
    },
    {
      id: 'ord-d',
      customerName: 'Kak Ana',
      item: 'Kuih Seri Muka x1',
      amount: 5.2,
      paymentState: 'SudahBayar',
      date: '2026-12-06',
    },
  ];

  it('filters on selectedDate by default with case and whitespace normalization', () => {
    const byDate = filterOrdersByCustomer(sampleOrders, {
      selectedDate: '2026-12-07',
      query: '  kak   ANA ',
    });
    expect(byDate.unpaidOrders.map((o) => o.id)).toEqual(['ord-a']);
    expect(byDate.paidOrders).toEqual([]);
    expect(byDate.unpaidSen).toBe(1500);
    expect(byDate.paidSen).toBe(0);

    const noMatchOnDate = filterOrdersByCustomer(sampleOrders, {
      selectedDate: '2026-12-07',
      query: 'Hafiz',
    });
    expect(noMatchOnDate.unpaidOrders).toEqual([]);
    expect(noMatchOnDate.paidOrders).toEqual([]);
  });

  it('searches across all dates newest-first and computes exact sen totals when scope is all', () => {
    const acrossDates = filterOrdersByCustomer(sampleOrders, {
      selectedDate: '2026-12-07',
      query: 'ana',
      scope: 'all',
    });
    expect(acrossDates.unpaidOrders.map((o) => o.id)).toEqual(['ord-a']);
    expect(acrossDates.paidOrders.map((o) => o.id)).toEqual(['ord-d']);
    expect(acrossDates.unpaidSen).toBe(1500);
    expect(acrossDates.paidSen).toBe(520);

    const allUnfiltered = filterOrdersByCustomer(sampleOrders, {
      selectedDate: '2026-12-07',
      query: '',
      scope: 'all',
    });
    expect(allUnfiltered.unpaidOrders.map((o) => o.date)).toEqual([
      '2026-12-07',
      '2026-12-05',
    ]);
    expect(allUnfiltered.paidOrders.map((o) => o.date)).toEqual([
      '2026-12-07',
      '2026-12-06',
    ]);
    expect(allUnfiltered.paidSen).toBe(2120);
  });

  it('formats itemized WhatsApp receipts in BM and EN', () => {
    const order: Order = {
      id: 'ord-rec-1',
      customerName: 'Kak Ana',
      item: 'Nasi Lemak Ayam x2, Karipap',
      amount: 19,
      paymentState: 'SudahBayar',
      date: '2026-12-08',
    };

    const bmReceipt = formatOrderReceipt(order, 'BM');
    expect(bmReceipt).toContain('Resit BukuOS');
    expect(bmReceipt).toContain('Pelanggan: Kak Ana');
    expect(bmReceipt).toContain('- Nasi Lemak Ayam x2');
    expect(bmReceipt).toContain('- Karipap');
    expect(bmReceipt).toContain('Jumlah: RM 19.00');
    expect(bmReceipt).toContain('Status: Sudah Bayar');

    const enReceipt = formatOrderReceipt(order, 'EN');
    expect(enReceipt).toContain('BukuOS Receipt');
    expect(enReceipt).toContain('Customer: Kak Ana');
    expect(enReceipt).toContain('Total: RM 19.00');
    expect(enReceipt).toContain('Status: Paid');
  });

  it('persists saved menu presets and computes multi-tap menu selections with custom items', () => {
    const mem = new MemoryStorage();
    const store = createEmptyStore('BM');
    expect(store.menuPresets).toEqual(DEFAULT_MENU_PRESETS);

    store.menuPresets = appendMenuPreset(
      store.menuPresets,
      { name: 'Sambal Hijau', price: 14 },
      'menu-custom-1',
    );
    expect(saveStore(store, mem).ok).toBe(true);

    const loaded = loadStore(mem);
    expect(loaded.store.menuPresets.some((p) => p.id === 'menu-custom-1')).toBe(
      true,
    );

    const selection = computeMenuSelection(
      loaded.store.menuPresets,
      { 'menu-kek-batik': 2, 'menu-custom-1': 1 },
      'EN',
      { name: 'Extra cheese', unitPriceRaw: '3.00', qty: 1 },
    );
    expect(selection.summaryText).toBe(
      'Kek Batik Indulgence x2, Sambal Hijau, Extra cheese',
    );
    expect(selection.totalSen).toBe(4700);
    expect(selection.amountRaw).toBe('47.00');

    const afterToggle = updateMenuPreset(loaded.store.menuPresets, 'menu-custom-1', {
      name: 'Sambal Hijau Special',
      price: 16,
      available: false,
    });
    const hiddenSelection = computeMenuSelection(
      afterToggle,
      { 'menu-kek-batik': 1, 'menu-custom-1': 2 },
      'EN',
    );
    expect(hiddenSelection.summaryText).toBe('Kek Batik Indulgence');
    expect(hiddenSelection.totalSen).toBe(1500);

    const afterRemove = removeMenuPreset(
      afterToggle,
      'menu-custom-1',
    );
    expect(afterRemove.some((p) => p.id === 'menu-custom-1')).toBe(false);
  });
});
