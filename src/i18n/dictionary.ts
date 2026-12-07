import type { ExpenseCategory, Language } from '../types';

export interface QuickMenuPreset {
  id: string;
  labelBm: string;
  labelEn: string;
  defaultAmount: string;
}

export interface QuickCostPreset {
  id: string;
  labelBm: string;
  labelEn: string;
  category: ExpenseCategory;
  defaultAmount: string;
}

export const QUICK_MENU_PRESETS: QuickMenuPreset[] = [
  {
    id: 'nl-ayam',
    labelBm: 'Nasi Lemak Ayam',
    labelEn: 'Nasi Lemak Ayam',
    defaultAmount: '7.50',
  },
  {
    id: 'nl-biasa',
    labelBm: 'Nasi Lemak Biasa',
    labelEn: 'Nasi Lemak Biasa',
    defaultAmount: '3.50',
  },
  {
    id: 'seri-muka',
    labelBm: 'Kuih Seri Muka',
    labelEn: 'Kuih Seri Muka',
    defaultAmount: '5.00',
  },
  {
    id: 'karipap',
    labelBm: 'Karipap',
    labelEn: 'Karipap',
    defaultAmount: '4.00',
  },
  {
    id: 'kek-batik',
    labelBm: 'Kek Batik',
    labelEn: 'Kek Batik',
    defaultAmount: '8.00',
  },
  {
    id: 'puding-karamel',
    labelBm: 'Puding Karamel',
    labelEn: 'Puding Karamel',
    defaultAmount: '6.00',
  },
];

export const QUICK_COST_PRESETS: QuickCostPreset[] = [
  {
    id: 'cost-ayam-santan',
    labelBm: 'Ayam, santan & beras',
    labelEn: 'Chicken, coconut milk & rice',
    category: 'BahanMasak',
    defaultAmount: '32.00',
  },
  {
    id: 'cost-kuih-bahan',
    labelBm: 'Tepung, gula melaka & pandan',
    labelEn: 'Flour, palm sugar & pandan',
    category: 'BahanMasak',
    defaultAmount: '18.00',
  },
  {
    id: 'cost-bungkus',
    labelBm: 'Daun pisang & bekas makanan',
    labelEn: 'Banana leaves & containers',
    category: 'Pembungkusan',
    defaultAmount: '10.00',
  },
  {
    id: 'cost-gas',
    labelBm: 'Gas memasak harian',
    labelEn: 'Daily cooking gas',
    category: 'GasUtiliti',
    defaultAmount: '12.00',
  },
  {
    id: 'cost-telur',
    labelBm: 'Telur, ikan bilis & timun',
    labelEn: 'Eggs, anchovies & cucumber',
    category: 'BahanMasak',
    defaultAmount: '15.50',
  },
  {
    id: 'cost-resit',
    labelBm: 'Plastik & tisu dapur',
    labelEn: 'Bags & kitchen tissue',
    category: 'LainLain',
    defaultAmount: '6.50',
  },
];

export const COPY = {
  BM: {
    brand: {
      title: 'BukuOS',
      subtitle: 'Buku 555 Digital',
      privacyNote: 'Simpan dalam telefon sahaja (tiada akaun bank / nombor telefon)',
    },
    nav: {
      today: 'Hari Ini',
      orders: 'Pesanan',
      expenses: 'Belanja',
      roi: 'Untung',
      addOrder: 'Tambah Pesanan',
      back: 'Kembali',
    },
    header: {
      dateLabel: 'Tarikh',
      prevDay: 'Hari sebelum',
      nextDay: 'Hari berikut',
      goToday: 'Hari Ini',
      loadSample: 'Muat Contoh',
      clearSample: 'Padam Contoh',
      langSwitchLabel: 'Tukar bahasa',
    },
    summary: {
      takingsLabel: 'Duit Masuk Hari Ini',
      takingsForDatePrefix: 'Duit Masuk',
      takingsNote:
        'Duit yang sudah dibayar (bukan hasil jualan bersih).',
      pendingLabel: 'Belum Bayar',
      paidLabel: 'Sudah Bayar',
      ordersUnit: 'pesanan',
      unpaidAmountPrefix: 'Belum bayar:',
      reconcileHint: 'Senarai yang sudah bayar.',
    },
    action: {
      addOrder: '+ Tambah Pesanan',
      closeForm: 'Tutup',
      markPaid: 'Sudah Bayar',
      save: 'Simpan',
      cancel: 'Batal',
      saveExpense: 'Simpan Belanja',
      deleteExpense: 'Padam',
    },
    field: {
      customerName: 'Nama Pelanggan',
      customerPlaceholder: 'cth. Kak Ana',
      item: 'Menu / Makanan',
      itemPlaceholder: 'cth. Nasi Lemak Ayam x2',
      quickMenuLabel: 'Pilih Menu (+ / -)',
      amount: 'Harga (RM)',
      amountPlaceholder: '15.00',
      paymentState: 'Sudah bayar?',
      date: 'Tarikh',
    },
    expenses: {
      dailyTotalLabel: 'Belanja Hari Ini',
      dailyTotalForDatePrefix: 'Belanja',
      dailyTotalNote: 'Jumlah kos bahan & dapur.',
      formTitle: 'Tambah Belanja',
      quickPresetLabel: 'Pilih Belanja (+ / -)',
      labelField: 'Barang / Perkara',
      labelPlaceholder: 'cth. Santan, beras & daun pisang',
      categoryField: 'Kategori',
      amountField: 'Harga (RM)',
      listTitle: 'Senarai Belanja',
      empty: 'Tiada belanja lagi.',
      categories: {
        BahanMasak: 'Bahan Masak',
        Pembungkusan: 'Bungkusan',
        GasUtiliti: 'Gas & Bil',
        LainLain: 'Lain-lain',
      } as Record<ExpenseCategory, string>,
    },
    roi: {
      rangeToday: 'Hari Ini',
      rangeWeek: '7 Hari',
      rangeCaptionToday: 'Kiraan hari ini',
      rangeCaptionWeek: 'Kiraan 7 hari',
      takingsReceived: 'Duit Masuk',
      takingsSub: 'Sudah bayar',
      totalCost: 'Jumlah Belanja',
      totalCostSub: 'Bahan & dapur',
      netProfit: 'Untung',
      netProfitPositiveSub: 'Baki lepas tolak belanja',
      netProfitNegativeSub: 'Belanja lebih dari duit masuk',
      roiLabel: 'Pulangan Modal',
      roiZeroCostWithTakings: 'Tiada kos',
      roiZeroCostHint: 'Tambah belanja untuk kira',
      roiNoActivity: '0%',
      roiNoActivityHint: 'Belum ada rekod',
      roiCalculatedHint: 'Untung atas kos belanja',
      breakEvenTitle: 'Balik Modal',
      breakEvenCovered: 'Sudah balik modal',
      breakEvenShortfall: 'Belum balik modal',
      breakEvenNoCost: 'Tiada belanja dicatat',
      costCoveredLabel: 'Modal ditampung',
      marginLabel: 'Kadar untung',
      marginNa: '-',
      categoryTitle: 'Pecahan Belanja',
      categoryEmpty: 'Tiada belanja lagi.',
      impactTitle: 'Ringkasan',
      impactUnpaidLabel: 'Belum Bayar',
      impactUnpaidSub: 'Perlu kutip',
      impactEntriesLabel: 'Jumlah Rekod',
      impactEntriesSub: 'Pesanan & belanja',
      impactMinutesLabel: 'Masa Dijimatkan',
      impactMinutesUnit: 'minit',
      impactEstimateDisclaimer: 'Anggaran sahaja.',
    },
    empty: {
      noOrders: 'Tiada pesanan lagi. Tekan "Tambah Pesanan" untuk mula.',
      allPaid: 'Semua sudah dibayar.',
      noPaidYet: 'Belum ada yang bayar.',
    },
    error: {
      required: 'Sila isi semua ruangan wajib dengan betul.',
      invalidAmount: 'Masukkan jumlah RM yang sah (0 atau lebih, maks 2 titik perpuluhan).',
      storage:
        'Storan peranti tidak tersedia. Pastikan mod privasi ditutup.',
    },
  },
  EN: {
    brand: {
      title: 'BukuOS',
      subtitle: 'Digital Buku 555',
      privacyNote: 'Saved on your phone only (no bank account or phone number)',
    },
    nav: {
      today: 'Today',
      orders: 'Orders',
      expenses: 'Costs',
      roi: 'Profit',
      addOrder: 'Add Order',
      back: 'Back',
    },
    header: {
      dateLabel: 'Date',
      prevDay: 'Previous day',
      nextDay: 'Next day',
      goToday: 'Today',
      loadSample: 'Load Sample',
      clearSample: 'Clear Sample',
      langSwitchLabel: 'Switch language',
    },
    summary: {
      takingsLabel: 'Money In Today',
      takingsForDatePrefix: 'Money In',
      takingsNote: 'Paid cash only (not revenue, not profit).',
      pendingLabel: 'Unpaid',
      paidLabel: 'Paid',
      ordersUnit: 'orders',
      unpaidAmountPrefix: 'Owed:',
      reconcileHint: 'Paid orders.',
    },
    action: {
      addOrder: '+ Add Order',
      closeForm: 'Close',
      markPaid: 'Mark Paid',
      save: 'Save Order',
      cancel: 'Cancel',
      saveExpense: 'Save Cost',
      deleteExpense: 'Delete',
    },
    field: {
      customerName: 'Customer Name',
      customerPlaceholder: 'e.g. Kak Ana',
      item: 'Food Item',
      itemPlaceholder: 'e.g. Nasi Lemak Ayam x2',
      quickMenuLabel: 'Pick Food (+ / -)',
      amount: 'Price (RM)',
      amountPlaceholder: '15.00',
      paymentState: 'Paid?',
      date: 'Date',
    },
    expenses: {
      dailyTotalLabel: 'Spent Today',
      dailyTotalForDatePrefix: 'Spent',
      dailyTotalNote: 'Kitchen & ingredient costs.',
      formTitle: 'Add Cost',
      quickPresetLabel: 'Pick Costs (+ / -)',
      labelField: 'Item / Description',
      labelPlaceholder: 'e.g. Coconut milk, rice & banana leaves',
      categoryField: 'Category',
      amountField: 'Price (RM)',
      listTitle: 'Cost List',
      empty: 'No costs added yet.',
      categories: {
        BahanMasak: 'Ingredients',
        Pembungkusan: 'Packaging',
        GasUtiliti: 'Gas & Bills',
        LainLain: 'Others',
      } as Record<ExpenseCategory, string>,
    },
    roi: {
      rangeToday: 'Today',
      rangeWeek: '7 Days',
      rangeCaptionToday: 'Showing today',
      rangeCaptionWeek: 'Showing last 7 days',
      takingsReceived: 'Money In',
      takingsSub: 'Paid orders',
      totalCost: 'Total Spent',
      totalCostSub: 'Kitchen & supplies',
      netProfit: 'Profit',
      netProfitPositiveSub: 'Left after costs',
      netProfitNegativeSub: 'Spent more than earned',
      roiLabel: 'Return on Cost',
      roiZeroCostWithTakings: 'No costs',
      roiZeroCostHint: 'Add costs to see return',
      roiNoActivity: '0%',
      roiNoActivityHint: 'No records yet',
      roiCalculatedHint: 'Profit vs what you spent',
      breakEvenTitle: 'Cost Covered',
      breakEvenCovered: 'Costs covered',
      breakEvenShortfall: 'Not yet covered',
      breakEvenNoCost: 'No costs added',
      costCoveredLabel: 'Covered',
      marginLabel: 'Profit share',
      marginNa: '-',
      categoryTitle: 'Where Money Went',
      categoryEmpty: 'No costs yet.',
      impactTitle: 'Summary',
      impactUnpaidLabel: 'Unpaid Orders',
      impactUnpaidSub: 'Still to collect',
      impactEntriesLabel: 'Total Entries',
      impactEntriesSub: 'Orders & costs',
      impactMinutesLabel: 'Time Saved',
      impactMinutesUnit: 'mins',
      impactEstimateDisclaimer: 'Estimate only.',
    },
    empty: {
      noOrders: 'No orders yet. Tap "Add Order" to start.',
      allPaid: 'All orders paid.',
      noPaidYet: 'No paid orders yet.',
    },
    error: {
      required: 'Please fill in all required fields correctly.',
      invalidAmount: 'Enter a valid RM amount (0 or more, max 2 decimal places).',
      storage:
        'Device storage is unavailable. Check that private browsing is off.',
    },
  },
} as const;

export type CopyBundle = (typeof COPY)[Language];

export function getCopy(lang: Language): CopyBundle {
  return COPY[lang];
}
