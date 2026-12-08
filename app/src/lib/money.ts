import type {
  Expense,
  ExpenseCategory,
  MenuPreset,
  NewExpenseInput,
  NewOrderInput,
  Order,
} from '../types';
import { isValidDateString } from './date';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'BahanMasak',
  'Pembungkusan',
  'GasUtiliti',
  'LainLain',
];

export function toSen(amount: number): number {
  if (!Number.isFinite(amount)) {
    return 0;
  }
  return Math.round(amount * 100);
}

export function fromSen(sen: number): number {
  if (!Number.isFinite(sen)) {
    return 0;
  }
  return Number((Math.round(sen) / 100).toFixed(2));
}

export function formatRmFromSen(sen: number): string {
  const rounded = Math.round(Number.isFinite(sen) ? sen : 0);
  if (rounded < 0) {
    return `-RM ${(Math.abs(rounded) / 100).toFixed(2)}`;
  }
  return `RM ${(rounded / 100).toFixed(2)}`;
}

export function formatRm(amount: number): string {
  return formatRmFromSen(toSen(amount));
}

export function parseRmAmount(
  raw: string,
): { ok: true; sen: number; amount: number } | { ok: false } {
  const cleaned = raw.trim();
  if (!cleaned) {
    return { ok: false };
  }
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(cleaned);
  if (!match) {
    return { ok: false };
  }
  const ringgit = Number(match[1]);
  const senPart = match[2] ? Number(match[2].padEnd(2, '0')) : 0;
  if (!Number.isFinite(ringgit) || !Number.isFinite(senPart)) {
    return { ok: false };
  }
  const totalSen = ringgit * 100 + senPart;
  if (!Number.isSafeInteger(totalSen) || totalSen < 0 || totalSen > 100_000_000) {
    return { ok: false };
  }
  return {
    ok: true,
    sen: totalSen,
    amount: fromSen(totalSen),
  };
}

export type ValidationErrorKey = 'required' | 'invalidAmount';

export function validateOrderInput(
  input: NewOrderInput,
):
  | {
      ok: true;
      value: Omit<Order, 'id'>;
    }
  | {
      ok: false;
      errorKey: ValidationErrorKey;
    } {
  const customerName = input.customerName.trim();
  const item = input.item.trim();

  if (
    customerName.length < 1 ||
    customerName.length > 80 ||
    item.length < 1 ||
    item.length > 120 ||
    !isValidDateString(input.date) ||
    (input.paymentState !== 'BelumBayar' && input.paymentState !== 'SudahBayar')
  ) {
    return { ok: false, errorKey: 'required' };
  }

  const parsedAmount = parseRmAmount(input.amountRaw);
  if (!parsedAmount.ok) {
    return { ok: false, errorKey: 'invalidAmount' };
  }

  return {
    ok: true,
    value: {
      customerName,
      item,
      amount: parsedAmount.amount,
      paymentState: input.paymentState,
      date: input.date,
    },
  };
}

export function validateExpenseInput(
  input: NewExpenseInput,
):
  | {
      ok: true;
      value: Omit<Expense, 'id'>;
    }
  | {
      ok: false;
      errorKey: ValidationErrorKey;
    } {
  const label = input.label.trim();
  if (
    label.length < 1 ||
    label.length > 120 ||
    !isValidDateString(input.date) ||
    !EXPENSE_CATEGORIES.includes(input.category)
  ) {
    return { ok: false, errorKey: 'required' };
  }

  const parsedAmount = parseRmAmount(input.amountRaw);
  if (!parsedAmount.ok) {
    return { ok: false, errorKey: 'invalidAmount' };
  }

  return {
    ok: true,
    value: {
      label,
      category: input.category,
      amount: parsedAmount.amount,
      date: input.date,
    },
  };
}

export interface DailyOrderSummary {
  hasilHariIniSen: number;
  unpaidSen: number;
  pendingCount: number;
  paidCount: number;
  unpaidOrders: Order[];
  paidOrders: Order[];
}

export function computeDailyOrderSummary(
  orders: Order[],
  selectedDate: string,
): DailyOrderSummary {
  const unpaidOrders: Order[] = [];
  const paidOrders: Order[] = [];
  let hasilHariIniSen = 0;
  let unpaidSen = 0;

  for (const order of orders) {
    if (order.date !== selectedDate) {
      continue;
    }
    const orderSen = toSen(order.amount);
    if (order.paymentState === 'SudahBayar') {
      hasilHariIniSen += orderSen;
      paidOrders.push(order);
    } else {
      unpaidSen += orderSen;
      unpaidOrders.push(order);
    }
  }

  return {
    hasilHariIniSen,
    unpaidSen,
    pendingCount: unpaidOrders.length,
    paidCount: paidOrders.length,
    unpaidOrders,
    paidOrders,
  };
}

export type OrderFilterScope = 'date' | 'all';

export interface FilteredOrdersResult {
  unpaidOrders: Order[];
  paidOrders: Order[];
  unpaidSen: number;
  paidSen: number;
}

function normalizeSearchText(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLocaleLowerCase();
}

export function filterOrdersByCustomer(
  orders: Order[],
  options: {
    selectedDate: string;
    query: string;
    scope?: OrderFilterScope;
  },
): FilteredOrdersResult {
  const scope = options.scope ?? 'date';
  const needle = normalizeSearchText(options.query);

  const scoped =
    scope === 'date'
      ? orders.filter((order) => order.date === options.selectedDate)
      : [...orders].sort((a, b) => b.date.localeCompare(a.date));

  const unpaidOrders: Order[] = [];
  const paidOrders: Order[] = [];
  let unpaidSen = 0;
  let paidSen = 0;

  for (const order of scoped) {
    if (needle && !normalizeSearchText(order.customerName).includes(needle)) {
      continue;
    }
    const orderSen = toSen(order.amount);
    if (order.paymentState === 'SudahBayar') {
      paidSen += orderSen;
      paidOrders.push(order);
    } else {
      unpaidSen += orderSen;
      unpaidOrders.push(order);
    }
  }

  return {
    unpaidOrders,
    paidOrders,
    unpaidSen,
    paidSen,
  };
}

export type RoiStatus = 'calculated' | 'zero_cost_positive' | 'zero_activity';

export interface CategoryCostBreakdownItem {
  category: ExpenseCategory;
  sen: number;
  sharePct: number;
}

export interface FinancialMetrics {
  takingsSen: number;
  costSen: number;
  netProfitSen: number;
  roiPercent: number | null;
  roiStatus: RoiStatus;
  breakEvenPct: number;
  marginPercent: number | null;
  categoryBreakdown: CategoryCostBreakdownItem[];
  unpaidCaughtSen: number;
  unpaidCaughtCount: number;
  paidCount: number;
  digitalEntriesCount: number;
  estimatedMinutesSaved: number;
}

export function computeFinancialMetrics(
  orders: Order[],
  expenses: Expense[],
  dates: string[],
): FinancialMetrics {
  const dateSet = new Set(dates);

  let takingsSen = 0;
  let unpaidCaughtSen = 0;
  let unpaidCaughtCount = 0;
  let paidCount = 0;
  let ordersInRange = 0;

  for (const order of orders) {
    if (!dateSet.has(order.date)) {
      continue;
    }
    ordersInRange += 1;
    const sen = toSen(order.amount);
    if (order.paymentState === 'SudahBayar') {
      takingsSen += sen;
      paidCount += 1;
    } else {
      unpaidCaughtSen += sen;
      unpaidCaughtCount += 1;
    }
  }

  let costSen = 0;
  let expensesInRange = 0;
  const categoryTotals: Record<ExpenseCategory, number> = {
    BahanMasak: 0,
    Pembungkusan: 0,
    GasUtiliti: 0,
    LainLain: 0,
  };

  for (const expense of expenses) {
    if (!dateSet.has(expense.date)) {
      continue;
    }
    expensesInRange += 1;
    const sen = toSen(expense.amount);
    costSen += sen;
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] ?? 0) + sen;
  }

  const netProfitSen = takingsSen - costSen;

  let roiPercent: number | null = null;
  let roiStatus: RoiStatus = 'zero_activity';

  if (costSen > 0) {
    roiPercent = Number((((takingsSen - costSen) / costSen) * 100).toFixed(1));
    roiStatus = 'calculated';
  } else if (takingsSen > 0) {
    roiPercent = null;
    roiStatus = 'zero_cost_positive';
  } else {
    roiPercent = null;
    roiStatus = 'zero_activity';
  }

  const breakEvenPct =
    costSen > 0
      ? Math.round((takingsSen / costSen) * 100)
      : takingsSen > 0
        ? 100
        : 0;

  const marginPercent =
    takingsSen > 0
      ? Number((((takingsSen - costSen) / takingsSen) * 100).toFixed(1))
      : null;

  const categoryBreakdown: CategoryCostBreakdownItem[] = EXPENSE_CATEGORIES.map(
    (category) => {
      const sen = categoryTotals[category];
      const sharePct = costSen > 0 ? Math.round((sen / costSen) * 100) : 0;
      return {
        category,
        sen,
        sharePct,
      };
    },
  );

  const digitalEntriesCount = ordersInRange + expensesInRange;
  // Deterministic on-device workflow estimate: ~1.5 min saved per order logged/reconciled + ~1 min per cost tallied vs scattered WhatsApp & Buku 555 calculation
  const estimatedMinutesSaved = Math.round(
    ordersInRange * 1.5 + expensesInRange * 1.0,
  );

  return {
    takingsSen,
    costSen,
    netProfitSen,
    roiPercent,
    roiStatus,
    breakEvenPct,
    marginPercent,
    categoryBreakdown,
    unpaidCaughtSen,
    unpaidCaughtCount,
    paidCount,
    digitalEntriesCount,
    estimatedMinutesSaved,
  };
}

export interface QuantityPresetLike {
  id: string;
  labelBm: string;
  labelEn: string;
  defaultAmount: string;
}

export interface CustomQuantityItem {
  name: string;
  unitPriceRaw: string;
  qty: number;
}

/**
 * Computes combined item summary text and integer-sen total for selected quick presets
 * and an optional custom item with quantity.
 */
export function computePresetSelection(
  presets: readonly QuantityPresetLike[],
  quantities: Record<string, number>,
  language: 'BM' | 'EN',
  customItem?: CustomQuantityItem,
): { summaryText: string; totalSen: number; amountRaw: string } {
  const parts: string[] = [];
  let totalSen = 0;

  for (const preset of presets) {
    const qty = Math.max(0, Math.floor(quantities[preset.id] ?? 0));
    if (qty <= 0) continue;

    const parsed = parseRmAmount(preset.defaultAmount);
    const unitSen = parsed.ok ? parsed.sen : 0;
    totalSen += unitSen * qty;

    const label = language === 'BM' ? preset.labelBm : preset.labelEn;
    parts.push(qty === 1 ? label : `${label} x${qty}`);
  }

  if (customItem) {
    const qty = Math.max(0, Math.floor(customItem.qty));
    if (qty > 0) {
      const parsed = parseRmAmount(customItem.unitPriceRaw);
      const unitSen = parsed.ok ? parsed.sen : 0;
      totalSen += unitSen * qty;

      const name = customItem.name.trim();
      if (name) {
        parts.push(qty === 1 ? name : `${name} x${qty}`);
      }
    }
  }

  return {
    summaryText: parts.join(', '),
    totalSen,
    amountRaw: totalSen > 0 ? (totalSen / 100).toFixed(2) : '',
  };
}

/**
 * Computes combined item summary and integer-sen total for saved seller menu presets.
 */
export function computeMenuSelection(
  menuPresets: readonly MenuPreset[],
  quantities: Record<string, number>,
  language: 'BM' | 'EN',
  customItem?: CustomQuantityItem,
): { summaryText: string; totalSen: number; amountRaw: string } {
  const mapped: QuantityPresetLike[] = menuPresets
    .filter((preset) => preset.available !== false)
    .map((preset) => ({
      id: preset.id,
      labelBm: preset.name,
      labelEn: preset.name,
      defaultAmount: (toSen(preset.price) / 100).toFixed(2),
    }));
  return computePresetSelection(mapped, quantities, language, customItem);
}
