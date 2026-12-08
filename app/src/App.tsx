import {
  AlertTriangle,
  ClipboardList,
  Receipt,
  Settings as SettingsIcon,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { AddToHomeGuide } from './components/AddToHomeGuide';
import { ExpensesTab } from './components/ExpensesTab';
import { Header } from './components/Header';
import { OrdersTab } from './components/OrdersTab';
import { RoiTab } from './components/RoiTab';
import { SettingsTab } from './components/settings/SettingsTab';
import { getCopy } from './i18n/dictionary';
import { getMytToday, shiftDateString } from './lib/date';
import {
  appendExpense,
  appendOrder,
  markOrderPaid,
  removeExpense,
} from './lib/ledger';
import { computeDailyOrderSummary } from './lib/money';
import {
  clearSampleData,
  hasSampleData,
  mergeSampleData,
} from './lib/sampleData';
import { applySettings } from './lib/settings';
import { loadStore, saveStore } from './lib/storage';
import { defaultThemeSlug, themes } from './astryx-themes';
import type {
  BukuOsStore,
  Expense,
  Language,
  Order,
  Settings,
  TabId,
} from './types';

export function App() {
  const initialLoad = useMemo(() => loadStore(), []);
  const [store, setStore] = useState<BukuOsStore>(initialLoad.store);
  const [storageError, setStorageError] = useState<boolean>(
    !initialLoad.storageAvailable || initialLoad.hadError,
  );
  const [todayMyt] = useState<string>(() => getMytToday());
  const [selectedDate, setSelectedDate] = useState<string>(() => getMytToday());
  const [activeTab, setActiveTab] = useState<TabId>('orders');
  const [notice, setNotice] = useState({ sequence: 0, text: '' });
  const bm = store.language === 'BM';
  const announce = (text: string) => setNotice((prev) => ({ sequence: prev.sequence + 1, text }));

  const copy = getCopy(store.language);

  useEffect(() => {
    document.documentElement.lang = store.language === 'BM' ? 'ms' : 'en';
    applySettings(store.settings);
  }, [store.language, store.settings]);

  const updateAndPersist = (updater: (prev: BukuOsStore) => BukuOsStore) => {
    setStore((prev) => {
      const next = updater(prev);
      const result = saveStore(next);
      if (!result.ok) {
        setStorageError(true);
      }
      return next;
    });
  };

  const handleToggleLanguage = (language: Language) => {
    updateAndPersist((prev) => ({
      ...prev,
      language,
    }));
  };

  const handleSettingsChange = (patch: Partial<Settings>) => {
    updateAndPersist((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleAddOrder = (input: Omit<Order, 'id'>) => {
    announce(bm ? 'Pesanan ditambah.' : 'Order added.');
    updateAndPersist((prev) => ({
      ...prev,
      orders: appendOrder(prev.orders, input),
    }));
    if (input.date !== selectedDate) {
      setSelectedDate(input.date);
    }
  };

  const handleMarkOrderPaid = (orderId: string) => {
    announce(bm ? 'Pesanan ditanda sudah bayar.' : 'Order marked as paid.');
    updateAndPersist((prev) => {
      const nextOrders = markOrderPaid(prev.orders, orderId);
      if (nextOrders === prev.orders) {
        return prev;
      }
      return {
        ...prev,
        orders: nextOrders,
      };
    });
  };

  const handleAddExpense = (input: Omit<Expense, 'id'>) => {
    announce(bm ? 'Kos ditambah.' : 'Expense added.');
    updateAndPersist((prev) => ({
      ...prev,
      expenses: appendExpense(prev.expenses, input),
    }));
    if (input.date !== selectedDate) {
      setSelectedDate(input.date);
    }
  };

  const handleDeleteExpense = (expenseId: string) => {
    announce(bm ? 'Kos dipadam.' : 'Expense deleted.');
    updateAndPersist((prev) => ({
      ...prev,
      expenses: removeExpense(prev.expenses, expenseId),
    }));
  };

  const handleLoadSample = () => {
    announce(bm ? 'Data contoh dimuatkan.' : 'Sample data loaded.');
    const anchor = getMytToday();
    setSelectedDate(anchor);
    updateAndPersist((prev) => mergeSampleData(prev, anchor));
  };

  const handleClearSample = () => {
    announce(bm ? 'Data contoh dipadam.' : 'Sample data cleared.');
    updateAndPersist((prev) => clearSampleData(prev));
  };

  const dailySummary = computeDailyOrderSummary(store.orders, selectedDate);
  const samplePresent = hasSampleData(store);

  const tabs: {
    id: TabId;
    label: string;
    badge?: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'orders',
      label: copy.nav.orders,
      badge: dailySummary.pendingCount > 0 ? dailySummary.pendingCount : undefined,
      icon: <ClipboardList className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'expenses',
      label: copy.nav.expenses,
      icon: <Receipt className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'roi',
      label: copy.nav.roi,
      icon: <TrendingUp className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'settings',
      label: copy.settings.title,
      icon: <SettingsIcon className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
  ];

  function navigation(desktop: boolean) {
    const label = desktop
      ? (bm ? 'Navigasi utama' : 'Primary navigation')
      : (bm ? 'Tab mudah alih' : 'Mobile tabs');
    return (
      <nav aria-label={label} className={desktop
        ? 'hidden border-b border-[var(--buku-control-border)] bg-[var(--buku-cream)] lg:block'
        : 'fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--buku-control-border)] bg-[var(--buku-card)] pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden'}>
        <div className={desktop ? 'mx-auto flex max-w-6xl gap-2 px-5 pt-2' : 'mx-auto grid max-w-lg grid-cols-4 gap-2 px-2 pt-2'}>
          {tabs.map((tab) => (
            <button key={tab.id} type="button" aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => setActiveTab(tab.id)}
              className={desktop
                ? '-mb-px flex min-h-12 items-center gap-2 rounded-t-xl border-x-2 border-t-[3px] border-[var(--buku-control-border)] bg-[var(--buku-card)] px-5 text-base font-bold hover:bg-[var(--buku-cream)] aria-[current=page]:border-t-[var(--buku-focus)] aria-[current=page]:bg-[var(--buku-paper)]'
                : 'flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 text-sm font-bold hover:bg-[var(--buku-button)] aria-[current=page]:bg-[#8B261D] aria-[current=page]:text-[#FFFDF8]'}>
              <span className="flex items-center gap-1">{tab.icon}
                {tab.badge !== undefined && <span className="rounded-md bg-[var(--buku-warn-bg)] px-1.5 py-0.5 text-xs font-bold text-[var(--buku-warn-ink)] tabular-nums">{tab.badge}</span>}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={store.settings.theme}>
      <div className="flex min-h-screen flex-col pb-28 lg:pb-10">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[var(--buku-card)] focus:px-4 focus:py-3 focus:font-bold">
        {bm ? 'Langkau ke kandungan utama' : 'Skip to main content'}
      </a>
      <Header
        language={store.language}
        copy={copy}
        selectedDate={selectedDate}
        todayMyt={todayMyt}
        hasSample={samplePresent}
        onSelectDate={setSelectedDate}
        onPrevDate={() => setSelectedDate((d) => shiftDateString(d, -1))}
        onNextDate={() => setSelectedDate((d) => shiftDateString(d, 1))}
        onGoToday={() => setSelectedDate(getMytToday())}
        onLoadSample={handleLoadSample}
        onClearSample={handleClearSample}
      />
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        <span key={notice.sequence}>{notice.text}</span>
      </div>
      {storageError && (
        <div role="alert" className="border-b-2 border-[var(--buku-warn-line)] bg-[var(--buku-warn-bg)] text-[var(--buku-warn-ink)]">
          <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-3 font-semibold sm:px-5">
            <AlertTriangle size={20} className="shrink-0" aria-hidden="true" />{copy.error.storage}
          </div>
        </div>
      )}
      {navigation(true)}
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-3 py-4 sm:px-5 sm:py-6">
        {activeTab === 'orders' && (
          <OrdersTab language={store.language} copy={copy} selectedDate={selectedDate} todayMyt={todayMyt} orders={store.orders}
            onAddOrder={handleAddOrder} onMarkPaid={handleMarkOrderPaid} />
        )}
        {activeTab === 'expenses' && (
          <ExpensesTab language={store.language} copy={copy} selectedDate={selectedDate} todayMyt={todayMyt} expenses={store.expenses}
            onAddExpense={handleAddExpense} onDeleteExpense={handleDeleteExpense} />
        )}
        {activeTab === 'roi' && (
          <RoiTab language={store.language} copy={copy} selectedDate={selectedDate} orders={store.orders} expenses={store.expenses} />
        )}
        {activeTab === 'settings' && (
          <SettingsTab language={store.language} settings={store.settings} copy={copy}
            onLanguageChange={handleToggleLanguage} onSettingsChange={handleSettingsChange} />
        )}
      </main>
      <AddToHomeGuide copy={copy} />
      {navigation(false)}
      </div>
    </Theme>
  );
}
