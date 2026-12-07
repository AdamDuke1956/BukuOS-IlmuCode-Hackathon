import type { Expense, Order } from '../types';
import { fromSen, toSen } from './money';

let fallbackCounter = 0;

export function createId(prefix: 'ord' | 'exp' = 'ord'): string {
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return `${prefix}-${globalThis.crypto.randomUUID()}`;
  }
  fallbackCounter += 1;
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${fallbackCounter}-${rand}`;
}

/**
 * Appends a new Order with a unique id without overwriting existing orders,
 * even when customerName, item, amount, and date are identical.
 */
export function appendOrder(
  orders: Order[],
  input: Omit<Order, 'id'>,
  customId?: string,
): Order[] {
  const newOrder: Order = {
    id: customId ?? createId('ord'),
    customerName: input.customerName.trim(),
    item: input.item.trim(),
    amount: fromSen(toSen(input.amount)),
    paymentState: input.paymentState,
    date: input.date,
  };
  return [newOrder, ...orders];
}

/**
 * Strictly idempotent transition: BelumBayar -> SudahBayar.
 * If already SudahBayar (or id not found), returns the exact existing array reference or equivalent state with zero double-counting.
 */
export function markOrderPaid(orders: Order[], orderId: string): Order[] {
  let changed = false;
  const next = orders.map((order) => {
    if (order.id !== orderId) {
      return order;
    }
    if (order.paymentState === 'SudahBayar') {
      return order;
    }
    changed = true;
    return {
      ...order,
      paymentState: 'SudahBayar' as const,
    };
  });
  return changed ? next : orders;
}

export function appendExpense(
  expenses: Expense[],
  input: Omit<Expense, 'id'>,
  customId?: string,
): Expense[] {
  const newExpense: Expense = {
    id: customId ?? createId('exp'),
    label: input.label.trim(),
    category: input.category,
    amount: fromSen(toSen(input.amount)),
    date: input.date,
  };
  return [newExpense, ...expenses];
}

export function removeExpense(expenses: Expense[], expenseId: string): Expense[] {
  return expenses.filter((expense) => expense.id !== expenseId);
}
