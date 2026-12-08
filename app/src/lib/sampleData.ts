import type { BukuOsStore, Expense, Order } from '../types';
import { shiftDateString } from './date';

export const SAMPLE_ID_PREFIX = 'sample-';

export function isSampleRecordId(id: string): boolean {
  return id.startsWith(SAMPLE_ID_PREFIX);
}

export function hasSampleData(store: BukuOsStore): boolean {
  return (
    store.orders.some((o) => isSampleRecordId(o.id)) ||
    store.expenses.some((e) => isSampleRecordId(e.id))
  );
}

/**
 * Generates zero-PII realistic Malaysian home food vendor sample records
 * across anchorDate (today in MYT) and the previous 6 days.
 * Strictly first-name/honourific nicknames + food items + manual RM amounts only (Terms 16.2).
 */
export function buildSampleDataset(anchorDate: string): {
  orders: Order[];
  expenses: Expense[];
} {
  const d0 = anchorDate;
  const d1 = shiftDateString(anchorDate, -1);
  const d2 = shiftDateString(anchorDate, -2);
  const d3 = shiftDateString(anchorDate, -3);
  const d4 = shiftDateString(anchorDate, -4);
  const d5 = shiftDateString(anchorDate, -5);
  const d6 = shiftDateString(anchorDate, -6);

  const orders: Order[] = [
    {
      id: 'sample-ord-01',
      customerName: 'Kak Ana',
      item: 'Nasi Lemak Ayam x2',
      amount: 15.0,
      paymentState: 'BelumBayar',
      date: d0,
    },
    {
      id: 'sample-ord-02',
      customerName: 'Abang Faiz',
      item: 'Kuih Seri Muka x2',
      amount: 10.0,
      paymentState: 'BelumBayar',
      date: d0,
    },
    {
      id: 'sample-ord-03',
      customerName: 'Puan Salmah',
      item: 'Karipap Kentang x4',
      amount: 16.0,
      paymentState: 'SudahBayar',
      date: d0,
    },
    {
      id: 'sample-ord-04',
      customerName: 'Cik Nadia',
      item: 'Kek Batik Loyang Kecil x1',
      amount: 24.0,
      paymentState: 'SudahBayar',
      date: d0,
    },
    {
      id: 'sample-ord-05',
      customerName: 'Encik Rizal',
      item: 'Nasi Lemak Ayam x4',
      amount: 30.0,
      paymentState: 'SudahBayar',
      date: d0,
    },
    {
      id: 'sample-ord-06',
      customerName: 'Makcik Leha',
      item: 'Puding Karamel x3',
      amount: 18.0,
      paymentState: 'SudahBayar',
      date: d1,
    },
    {
      id: 'sample-ord-07',
      customerName: 'Kak Farah',
      item: 'Nasi Lemak Biasa x10',
      amount: 35.0,
      paymentState: 'SudahBayar',
      date: d1,
    },
    {
      id: 'sample-ord-08',
      customerName: 'Abang Hafiz',
      item: 'Kek Batik x2',
      amount: 16.0,
      paymentState: 'BelumBayar',
      date: d1,
    },
    {
      id: 'sample-ord-09',
      customerName: 'Puan Zaiton',
      item: 'Kuih Seri Muka Loyang x1',
      amount: 42.0,
      paymentState: 'SudahBayar',
      date: d2,
    },
    {
      id: 'sample-ord-10',
      customerName: 'Encik Amir',
      item: 'Nasi Lemak Ayam x5',
      amount: 37.5,
      paymentState: 'SudahBayar',
      date: d3,
    },
    {
      id: 'sample-ord-11',
      customerName: 'Cik Aina',
      item: 'Puding Karamel x4',
      amount: 24.0,
      paymentState: 'SudahBayar',
      date: d4,
    },
    {
      id: 'sample-ord-12',
      customerName: 'Kak Ros',
      item: 'Karipap x6 + Kuih Seri Muka x2',
      amount: 34.0,
      paymentState: 'SudahBayar',
      date: d5,
    },
    {
      id: 'sample-ord-13',
      customerName: 'Puan Hawa',
      item: 'Nasi Lemak Biasa x12',
      amount: 42.0,
      paymentState: 'SudahBayar',
      date: d6,
    },
  ];

  const expenses: Expense[] = [
    {
      id: 'sample-exp-01',
      label: 'Ayam segar, santan & beras',
      category: 'BahanMasak',
      amount: 32.5,
      date: d0,
    },
    {
      id: 'sample-exp-02',
      label: 'Daun pisang & bekas makanan',
      category: 'Pembungkusan',
      amount: 9.0,
      date: d0,
    },
    {
      id: 'sample-exp-03',
      label: 'Telur, gula melaka & pandan',
      category: 'BahanMasak',
      amount: 21.0,
      date: d1,
    },
    {
      id: 'sample-exp-04',
      label: 'Isian semula tong gas dapur',
      category: 'GasUtiliti',
      amount: 28.0,
      date: d2,
    },
    {
      id: 'sample-exp-05',
      label: 'Kotak kek batik & plastik',
      category: 'Pembungkusan',
      amount: 14.5,
      date: d3,
    },
    {
      id: 'sample-exp-06',
      label: 'Tepung, mentega & susu pekat',
      category: 'BahanMasak',
      amount: 26.0,
      date: d4,
    },
    {
      id: 'sample-exp-07',
      label: 'Tisu dapur & sabun basuh',
      category: 'LainLain',
      amount: 8.5,
      date: d5,
    },
    {
      id: 'sample-exp-08',
      label: 'Beras, ikan bilis & kacang',
      category: 'BahanMasak',
      amount: 24.0,
      date: d6,
    },
  ];

  return { orders, expenses };
}

export function mergeSampleData(
  store: BukuOsStore,
  anchorDate: string,
): BukuOsStore {
  const realOrders = store.orders.filter((o) => !isSampleRecordId(o.id));
  const realExpenses = store.expenses.filter((e) => !isSampleRecordId(e.id));
  const sample = buildSampleDataset(anchorDate);
  return {
    ...store,
    orders: [...realOrders, ...sample.orders],
    expenses: [...realExpenses, ...sample.expenses],
  };
}

export function clearSampleData(store: BukuOsStore): BukuOsStore {
  return {
    ...store,
    orders: store.orders.filter((o) => !isSampleRecordId(o.id)),
    expenses: store.expenses.filter((e) => !isSampleRecordId(e.id)),
  };
}
