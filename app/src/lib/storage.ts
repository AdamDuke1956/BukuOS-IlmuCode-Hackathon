import type {
  BukuOsStore,
  Expense,
  ExpenseCategory,
  Language,
  MenuPreset,
  Order,
} from '../types';
import { isValidDateString } from './date';
import { EXPENSE_CATEGORIES, fromSen, toSen } from './money';
import { DEFAULT_SETTINGS, sanitizeSettings } from './settings';

export const STORAGE_KEY = 'bukuos_v1';
export const LEGACY_ORDERS_KEY = 'ilmucode_orders_v1';

export const DEFAULT_MENU_PRESETS: MenuPreset[] = [
  { id: 'menu-kek-batik', name: 'Kek Batik Indulgence', price: 15, available: true },
  { id: 'menu-sambal-nyet', name: 'Sambal Nyet', price: 12, available: true },
  { id: 'menu-combo-box', name: 'Combo Box', price: 25, available: true },
  { id: 'menu-nl-ayam', name: 'Nasi Lemak Ayam', price: 7.5, available: true },
  { id: 'menu-nl-biasa', name: 'Nasi Lemak Biasa', price: 3.5, available: true },
  { id: 'menu-karipap', name: 'Karipap', price: 4, available: true },
];

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface LoadStoreResult {
  store: BukuOsStore;
  storageAvailable: boolean;
  hadError: boolean;
}

export function createEmptyStore(language: Language = 'BM'): BukuOsStore {
  return {
    version: 1,
    language,
    orders: [],
    expenses: [],
    menuPresets: DEFAULT_MENU_PRESETS.map((preset) => ({ ...preset })),
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function sanitizeMenuPreset(raw: unknown): MenuPreset | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const rec = raw as Record<string, unknown>;
  if (
    typeof rec.id !== 'string' ||
    !rec.id.trim() ||
    typeof rec.name !== 'string' ||
    !rec.name.trim() ||
    typeof rec.price !== 'number' ||
    !Number.isFinite(rec.price) ||
    rec.price < 0
  ) {
    return null;
  }
  return {
    id: rec.id.trim(),
    name: rec.name.trim().slice(0, 80),
    price: fromSen(toSen(rec.price)),
    available: rec.available === false ? false : true,
  };
}

export function sanitizeMenuPresets(raw: unknown): MenuPreset[] {
  if (!Array.isArray(raw)) {
    return DEFAULT_MENU_PRESETS.map((preset) => ({ ...preset }));
  }
  return raw
    .map(sanitizeMenuPreset)
    .filter((preset): preset is MenuPreset => preset !== null);
}

export function sanitizeOrder(raw: unknown): Order | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const rec = raw as Record<string, unknown>;
  if (
    typeof rec.id !== 'string' ||
    !rec.id.trim() ||
    typeof rec.customerName !== 'string' ||
    !rec.customerName.trim() ||
    typeof rec.item !== 'string' ||
    !rec.item.trim() ||
    typeof rec.amount !== 'number' ||
    !Number.isFinite(rec.amount) ||
    rec.amount < 0 ||
    (rec.paymentState !== 'BelumBayar' && rec.paymentState !== 'SudahBayar') ||
    typeof rec.date !== 'string' ||
    !isValidDateString(rec.date)
  ) {
    return null;
  }

  // Enforce strict 5 user-facing fields + internal id (zero prohibited fields)
  return {
    id: rec.id.trim(),
    customerName: rec.customerName.trim().slice(0, 80),
    item: rec.item.trim().slice(0, 120),
    amount: fromSen(toSen(rec.amount)),
    paymentState: rec.paymentState,
    date: rec.date,
  };
}

export function sanitizeExpense(raw: unknown): Expense | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const rec = raw as Record<string, unknown>;
  if (
    typeof rec.id !== 'string' ||
    !rec.id.trim() ||
    typeof rec.label !== 'string' ||
    !rec.label.trim() ||
    typeof rec.category !== 'string' ||
    !EXPENSE_CATEGORIES.includes(rec.category as ExpenseCategory) ||
    typeof rec.amount !== 'number' ||
    !Number.isFinite(rec.amount) ||
    rec.amount < 0 ||
    typeof rec.date !== 'string' ||
    !isValidDateString(rec.date)
  ) {
    return null;
  }

  return {
    id: rec.id.trim(),
    label: rec.label.trim().slice(0, 120),
    category: rec.category as ExpenseCategory,
    amount: fromSen(toSen(rec.amount)),
    date: rec.date,
  };
}

function resolveDefaultStorage(): StorageLike | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadStore(customStorage?: StorageLike | null): LoadStoreResult {
  const storage =
    customStorage === undefined ? resolveDefaultStorage() : customStorage;
  if (!storage) {
    return {
      store: createEmptyStore('BM'),
      storageAvailable: false,
      hadError: true,
    };
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      // Check legacy key from ADR 0001 if present
      const legacyRaw = storage.getItem(LEGACY_ORDERS_KEY);
      if (legacyRaw) {
        const parsedLegacy = JSON.parse(legacyRaw) as unknown;
        if (Array.isArray(parsedLegacy)) {
          const orders = parsedLegacy
            .map(sanitizeOrder)
            .filter((o): o is Order => o !== null);
          return {
            store: {
              version: 1,
              language: 'BM',
              orders,
              expenses: [],
              menuPresets: DEFAULT_MENU_PRESETS.map((preset) => ({ ...preset })),
              settings: { ...DEFAULT_SETTINGS },
            },
            storageAvailable: true,
            hadError: false,
          };
        }
      }
      // Probe write access so private browsing restrictions surface immediately
      storage.setItem('__bukuos_probe__', '1');
      storage.removeItem('__bukuos_probe__');
      return {
        store: createEmptyStore('BM'),
        storageAvailable: true,
        hadError: false,
      };
    }

    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') {
      return {
        store: createEmptyStore('BM'),
        storageAvailable: true,
        hadError: true,
      };
    }

    const language: Language = parsed.language === 'EN' ? 'EN' : 'BM';
    const orders = Array.isArray(parsed.orders)
      ? parsed.orders
          .map(sanitizeOrder)
          .filter((o): o is Order => o !== null)
      : [];
    const expenses = Array.isArray(parsed.expenses)
      ? parsed.expenses
          .map(sanitizeExpense)
          .filter((e): e is Expense => e !== null)
      : [];

    return {
      store: {
        version: 1,
        language,
        orders,
        expenses,
        menuPresets: sanitizeMenuPresets(parsed.menuPresets),
        settings: sanitizeSettings(parsed.settings),
      },
      storageAvailable: true,
      hadError: false,
    };
  } catch {
    return {
      store: createEmptyStore('BM'),
      storageAvailable: false,
      hadError: true,
    };
  }
}

export function saveStore(
  store: BukuOsStore,
  customStorage?: StorageLike | null,
): { ok: boolean } {
  const storage =
    customStorage === undefined ? resolveDefaultStorage() : customStorage;
  if (!storage) {
    return { ok: false };
  }

  try {
    const payload: BukuOsStore = {
      version: 1,
      language: store.language === 'EN' ? 'EN' : 'BM',
      orders: store.orders,
      expenses: store.expenses,
      menuPresets: sanitizeMenuPresets(store.menuPresets),
      settings: sanitizeSettings(store.settings),
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
