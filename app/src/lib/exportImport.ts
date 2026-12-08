import type { BukuOsStore, Expense, Language, Order } from '../types';
import { sanitizeSettings } from './settings';
import { sanitizeExpense, sanitizeMenuPresets, sanitizeOrder } from './storage';

// ADR 0002: JSON is the fidelity format (full store roundtrip, ids kept).
// CSV is the spreadsheet format for orders only; ids are reassigned on import.
// Import is all-or-nothing: any invalid record rejects the whole file.

export function exportJson(store: BukuOsStore): string {
  return JSON.stringify(
    {
      version: 1,
      language: store.language,
      orders: store.orders,
      expenses: store.expenses,
      menuPresets: sanitizeMenuPresets(store.menuPresets),
      settings: sanitizeSettings(store.settings),
    },
    null,
    2,
  );
}

export function parseJsonImport(text: string): BukuOsStore | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== 'object') return null;
  const rec = parsed as Record<string, unknown>;
  if (rec.version !== 1 || !Array.isArray(rec.orders)) return null;
  if (rec.expenses !== undefined && !Array.isArray(rec.expenses)) return null;

  const orders: Order[] = [];
  const seenOrderIds = new Set<string>();
  for (const raw of rec.orders) {
    const order = sanitizeOrder(raw);
    if (!order || seenOrderIds.has(order.id)) return null;
    seenOrderIds.add(order.id);
    orders.push(order);
  }

  const expenses: Expense[] = [];
  const seenExpenseIds = new Set<string>();
  const rawExpenses = Array.isArray(rec.expenses) ? rec.expenses : [];
  for (const raw of rawExpenses) {
    const expense = sanitizeExpense(raw);
    if (!expense || seenExpenseIds.has(expense.id)) return null;
    seenExpenseIds.add(expense.id);
    expenses.push(expense);
  }

  const language: Language = rec.language === 'EN' ? 'EN' : 'BM';
  return {
    version: 1,
    language,
    orders,
    expenses,
    menuPresets: sanitizeMenuPresets(rec.menuPresets),
    settings: sanitizeSettings(rec.settings),
  };
}

export const CSV_HEADERS = ['id', 'customerName', 'item', 'amount', 'paymentState', 'date'] as const;

function escapeCsvCell(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

export function exportOrdersCsv(orders: Order[]): string {
  const lines = [CSV_HEADERS.join(',')];
  for (const order of orders) {
    lines.push(
      [
        order.id,
        order.customerName,
        order.item,
        order.amount.toFixed(2),
        order.paymentState,
        order.date,
      ]
        .map(escapeCsvCell)
        .join(','),
    );
  }
  return lines.join('\r\n') + '\r\n';
}

function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell !== '' || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

export function parseCsvImport(text: string): Order[] | null {
  const rows = parseCsvRows(text).filter(
    (row, index, all) => !(index === all.length - 1 && row.length === 1 && row[0] === ''),
  );
  if (rows.length === 0) return null;
  const header = rows[0];
  if (header.length !== CSV_HEADERS.length || CSV_HEADERS.some((h, i) => header[i] !== h)) {
    return null;
  }

  const orders: Order[] = [];
  for (let r = 1; r < rows.length; r += 1) {
    const cells = rows[r];
    if (cells.length !== CSV_HEADERS.length) return null;
    const [, customerName, item, amountRaw, paymentState, date] = cells;
    if (!/^\d+(\.\d+)?$/.test(amountRaw.trim())) return null;
    const order = sanitizeOrder({
      id: `csv-order-${r}`,
      customerName,
      item,
      amount: Number(amountRaw),
      paymentState,
      date,
    });
    if (!order) return null;
    orders.push(order);
  }
  return orders;
}
