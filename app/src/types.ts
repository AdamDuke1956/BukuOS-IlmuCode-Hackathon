export type Language = 'BM' | 'EN';

export type PaymentState = 'BelumBayar' | 'SudahBayar';

export interface Order {
  id: string;
  customerName: string;
  item: string;
  amount: number;
  paymentState: PaymentState;
  date: string;
}

export type ExpenseCategory =
  | 'BahanMasak'
  | 'Pembungkusan'
  | 'GasUtiliti'
  | 'LainLain';

export interface Expense {
  id: string;
  label: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
}

export interface MenuPreset {
  id: string;
  name: string;
  price: number;
  available?: boolean;
}

export type TabId = 'orders' | 'expenses' | 'roi' | 'settings';

export type RangeMode = 'today' | 'week';

export type ListDateRange = 'day' | 'week' | 'month';

export type OrderStatusFilter = 'all' | PaymentState;

export type ExpenseCategoryFilter = 'all' | ExpenseCategory;

export type ThemeMode = 'system' | 'light' | 'dark';

export type TextSize = 'standard' | 'large' | 'xlarge';

export type FontFamily = 'sans' | 'serif';

export interface Settings {
  theme: ThemeMode;
  textSize: TextSize;
  font: FontFamily;
  reduceMotion: boolean;
  highContrast: boolean;
  underlineLinks: boolean;
  textSpacing: boolean;
}

export interface BukuOsStore {
  version: 1;
  language: Language;
  orders: Order[];
  expenses: Expense[];
  menuPresets: MenuPreset[];
  settings: Settings;
}

export interface NewOrderInput {
  customerName: string;
  item: string;
  amountRaw: string;
  paymentState: PaymentState;
  date: string;
}

export interface NewExpenseInput {
  label: string;
  category: ExpenseCategory;
  amountRaw: string;
  date: string;
}
