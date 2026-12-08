import {
  AlertTriangle,
  ClipboardList,
  Receipt,
  Settings as SettingsIcon,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { InternationalizationProvider } from '@astryxdesign/core/i18n';
import { AppShell } from '@astryxdesign/core/AppShell';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Badge } from '@astryxdesign/core/Badge';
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
  appendMenuPreset,
  appendOrder,
  markOrderPaid,
  removeExpense,
  removeMenuPreset,
  updateMenuPreset,
} from './lib/ledger';
import { computeDailyOrderSummary } from './lib/money';
import {
  clearSampleData,
  hasSampleData,
  mergeSampleData,
} from './lib/sampleData';
import { applySettings } from './lib/settings';
import { loadStore, saveStore } from './lib/storage';
import { buku555Theme } from './buku-555.js';
import { buku555SerifTheme } from './buku-555-serif.js';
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

  const handleImportStore = (next: BukuOsStore) => {
    announce(bm ? 'Data diimport.' : 'Data imported.');
    updateAndPersist(() => next);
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

  const handleAddMenuPreset = (input: { name: string; price: number }) => {
    announce(bm ? 'Menu disimpan.' : 'Menu item saved.');
    updateAndPersist((prev) => ({
      ...prev,
      menuPresets: appendMenuPreset(prev.menuPresets, input),
    }));
  };

  const handleRemoveMenuPreset = (presetId: string) => {
    announce(bm ? 'Menu dipadam.' : 'Menu item removed.');
    updateAndPersist((prev) => ({
      ...prev,
      menuPresets: removeMenuPreset(prev.menuPresets, presetId),
    }));
  };

  const handleUpdateMenuPreset = (
    presetId: string,
    patch: { name?: string; price?: number; available?: boolean },
  ) => {
    updateAndPersist((prev) => ({
      ...prev,
      menuPresets: updateMenuPreset(prev.menuPresets, presetId, patch),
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

  const pageTitle = tabs.find((tab) => tab.id === activeTab)?.label ?? copy.nav.orders;

  function navigation(desktop: boolean) {
    const label = desktop
      ? (bm ? 'Navigasi utama' : 'Primary navigation')
      : (bm ? 'Tab mudah alih' : 'Mobile tabs');
    return (
      <div aria-label={label} className={desktop
        ? 'hidden border-b border-[var(--buku-control-border)] bg-[var(--buku-cream)] px-5 py-2 lg:block'
        : 'fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--buku-control-border)] bg-[var(--buku-card)] pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 lg:hidden'}>
        <div className={desktop ? 'mx-auto max-w-6xl' : 'mx-auto max-w-lg'}>
          <TabList value={activeTab} onChange={(value) => setActiveTab(value as TabId)} layout="fill" size={desktop ? 'md' : 'sm'}>
            {tabs.map((tab) => (
              <Tab key={tab.id} value={tab.id} label={tab.label} icon={tab.icon}
                isLabelHidden={!desktop && store.settings.textSize !== 'standard'}
                endContent={tab.badge !== undefined ? <Badge label={tab.badge} /> : undefined} />
            ))}
          </TabList>
        </div>
      </div>
    );
  }

  return (
    <InternationalizationProvider locale={bm ? 'ms' : 'en'} overrides={{ ms: { '@astryx.field.required': 'Diperlukan' } }}>
    <Theme theme={store.settings.font === 'serif' ? buku555SerifTheme : buku555Theme} mode={store.settings.theme}>
      <AppShell height="auto" contentPadding={0} mobileNav={false} topNav={
        <Header
          language={store.language}
          copy={copy}
          pageTitle={pageTitle}
          selectedDate={selectedDate}
          todayMyt={todayMyt}
          hasSample={samplePresent}
          onSelectDate={setSelectedDate}
          onPrevDate={() => setSelectedDate((d) => shiftDateString(d, -1))}
          onNextDate={() => setSelectedDate((d) => shiftDateString(d, 1))}
          onGoToday={() => setSelectedDate(getMytToday())}
          onToggleDemo={() => (samplePresent ? handleClearSample() : handleLoadSample())}
        />
      }>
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
        <div className="mx-auto w-full max-w-6xl px-3 pt-4 pb-28 sm:px-5 sm:pt-6 lg:pb-10">
          {activeTab === 'orders' && (
            <OrdersTab language={store.language} copy={copy} selectedDate={selectedDate} todayMyt={todayMyt} orders={store.orders}
              menuPresets={store.menuPresets} onAddOrder={handleAddOrder} onMarkPaid={handleMarkOrderPaid}
              onAddMenuPreset={handleAddMenuPreset} onUpdateMenuPreset={handleUpdateMenuPreset} onRemoveMenuPreset={handleRemoveMenuPreset} />
          )}
          {activeTab === 'expenses' && (
            <ExpensesTab language={store.language} copy={copy} selectedDate={selectedDate} todayMyt={todayMyt} expenses={store.expenses}
              onAddExpense={handleAddExpense} onDeleteExpense={handleDeleteExpense} />
          )}
          {activeTab === 'roi' && (
            <RoiTab language={store.language} copy={copy} selectedDate={selectedDate} orders={store.orders} expenses={store.expenses} />
          )}
          {activeTab === 'settings' && (
            <SettingsTab language={store.language} settings={store.settings} store={store} copy={copy}
              onLanguageChange={handleToggleLanguage} onSettingsChange={handleSettingsChange} onImportStore={handleImportStore} />
          )}
        </div>
        <AddToHomeGuide copy={copy} />
      </AppShell>
      {navigation(false)}
    </Theme>
    </InternationalizationProvider>
  );
}
