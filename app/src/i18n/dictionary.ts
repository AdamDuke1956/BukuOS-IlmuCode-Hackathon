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
      title: 'Buku555 Digital',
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
      demo: 'Demo',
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
    search: {
      label: 'Cari Nama Pelanggan',
      placeholder: 'cth. Kak Ana',
      clear: 'Kosongkan',
      clearAria: 'Kosongkan carian nama pelanggan',
      scopeLabel: 'Skop tarikh carian',
      scopeDate: 'Tarikh Ini',
      scopeAll: 'Semua Tarikh',
      noMatchDate: 'Tiada pesanan pelanggan ini pada tarikh dipilih.',
      noMatchAll: 'Tiada pesanan pelanggan ini dalam buku.',
      searchAllAction: 'Cari Semua Tarikh',
      noUnpaidMatch: 'Tiada pesanan belum bayar yang sepadan.',
      noPaidMatch: 'Tiada pesanan sudah bayar yang sepadan.',
      matchedPaidTotal: 'Jumlah Sudah Bayar (Carian)',
    },
    error: {
      required: 'Sila isi semua ruangan wajib dengan betul.',
      invalidAmount: 'Masukkan jumlah RM yang sah (0 atau lebih, maks 2 titik perpuluhan).',
      storage:
        'Storan peranti tidak tersedia. Pastikan mod privasi ditutup.',
    },
    settings: {
      title: 'Tetapan',
      language: {
        title: 'Bahasa',
        bm: 'Bahasa Melayu',
        en: 'English',
      },
      appearance: {
        title: 'Penampilan',
        theme: 'Tema',
        system: 'Sistem',
        light: 'Cerah',
        dark: 'Gelap',
      },
      accessibility: {
        title: 'Kebolehcapaian',
        textSize: 'Saiz Teks',
        standard: 'Biasa',
        large: 'Besar',
        xlarge: 'Sangat Besar',
        font: 'Jenis Huruf',
        sans: 'Moden',
        serif: 'Buku',
        reset: 'Set Semula',
      },
      displayMotion: {
        title: 'Paparan & Gerakan',
        reduceMotion: 'Kurangkan Gerakan',
        highContrast: 'Kontras Tinggi',
        underlineLinks: 'Garis Bawah Pautan',
        textSpacing: 'Jarak Teks Lebih',
      },
      data: {
        title: 'Import & Eksport Data',
        exportLabel: 'Eksport Data',
        importLabel: 'Import Data',
        pending:
          'Belum tersedia. Butang ini berfungsi apabila ciri import dan eksport siap (WF-01).',
      },
      privacy: {
        title: 'Notis Privasi',
        body:
          'Semua rekod disimpan dalam storan pelayar telefon ini sahaja. Tiada akaun bank, e-dompet, atau nombor telefon pelanggan direkod. Eksport hanya berlaku bila anda tekan butang eksport. Memadam data pelayar memadam buku ini. Data contoh adalah palsu.',
      },
      about: {
        title: 'Perihal',
        name: 'Buku555 Digital',
        purpose:
          'Buku 555 digital untuk peniaga makanan rumah, berfungsi tanpa internet.',
        repo: 'Repositori GitHub',
      },
    },
    addToHome: {
      title: 'Pasang di Skrin Utama',
      android:
        'Buka menu pelayar, kemudian pilih Pasang aplikasi atau Tambah ke skrin utama.',
      ios: 'Tekan Kongsi, kemudian pilih Tambah ke Skrin Utama.',
      dismiss: 'Tutup panduan pasang',
    },
  },
  EN: {
    brand: {
      title: 'Buku555 Digital',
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
      demo: 'Demo',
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
    search: {
      label: 'Find Customer Name',
      placeholder: 'e.g. Kak Ana',
      clear: 'Clear',
      clearAria: 'Clear customer name search',
      scopeLabel: 'Search date scope',
      scopeDate: 'This Date',
      scopeAll: 'All Dates',
      noMatchDate: 'No orders for this customer on the selected date.',
      noMatchAll: 'No orders for this customer in this ledger.',
      searchAllAction: 'Search All Dates',
      noUnpaidMatch: 'No matching unpaid orders.',
      noPaidMatch: 'No matching paid orders.',
      matchedPaidTotal: 'Matched Paid Total',
    },
    error: {
      required: 'Please fill in all required fields correctly.',
      invalidAmount: 'Enter a valid RM amount (0 or more, max 2 decimal places).',
      storage:
        'Device storage is unavailable. Check that private browsing is off.',
    },
    settings: {
      title: 'Settings',
      language: {
        title: 'Language',
        bm: 'Bahasa Melayu',
        en: 'English',
      },
      appearance: {
        title: 'Appearance',
        theme: 'Theme',
        system: 'System',
        light: 'Light',
        dark: 'Dark',
      },
      accessibility: {
        title: 'Accessibility',
        textSize: 'Text Size',
        standard: 'Standard',
        large: 'Large',
        xlarge: 'Extra Large',
        font: 'Font',
        sans: 'Modern',
        serif: 'Book',
        reset: 'Reset',
      },
      displayMotion: {
        title: 'Display & Motion',
        reduceMotion: 'Reduce Motion',
        highContrast: 'High Contrast',
        underlineLinks: 'Underline Links',
        textSpacing: 'Extra Text Spacing',
      },
      data: {
        title: 'Import & Export Data',
        exportLabel: 'Export Data',
        importLabel: 'Import Data',
        pending:
          'Not available yet. These buttons work once import and export ships (WF-01).',
      },
      privacy: {
        title: 'Privacy Notice',
        body:
          'All records stay in this phone browser storage only. No bank accounts, e-wallets, or customer phone numbers are recorded. Export happens only when you press the export button. Clearing browser data deletes this ledger. Sample data is fake.',
      },
      about: {
        title: 'About',
        name: 'Buku555 Digital',
        purpose:
          'A digital Buku 555 for home food sellers that works without internet.',
        repo: 'GitHub repository',
      },
    },
    addToHome: {
      title: 'Add to Home Screen',
      android:
        'Open the browser menu, then choose Install app or Add to Home screen.',
      ios: 'Tap Share, then Add to Home Screen.',
      dismiss: 'Dismiss install guide',
    },
  },
} as const;

export type CopyBundle = (typeof COPY)[Language];

export function getCopy(lang: Language): CopyBundle {
  return COPY[lang];
}
