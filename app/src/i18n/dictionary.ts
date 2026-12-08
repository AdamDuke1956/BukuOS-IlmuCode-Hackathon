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
      privacyNote: '100% dalam telefon anda (tiada akaun bank / nombor telefon)',
    },
    nav: {
      today: 'Hari Ini',
      orders: 'Pesanan',
      expenses: 'Kos & Belanja',
      roi: 'Untung & ROI',
      addOrder: 'Tambah Pesanan',
      back: 'Kembali',
    },
    header: {
      dateLabel: 'Tarikh (MYT)',
      prevDay: 'Hari sebelum',
      nextDay: 'Hari berikut',
      goToday: 'Hari Ini',
      loadSample: 'Muat Contoh',
      clearSample: 'Padam Contoh',
    },
    summary: {
      takingsLabel: 'Hasil Hari Ini',
      takingsNote:
        'Jumlah bayaran diterima hari ini (bukan hasil jualan bersih atau untung).',
      pendingLabel: 'Belum Bayar',
      paidLabel: 'Sudah Bayar',
      ordersUnit: 'pesanan',
      unpaidAmountPrefix: 'Tertunggak:',
      reconcileHint: 'Senarai bayaran diterima untuk semakan kiraan tangan.',
    },
    action: {
      addOrder: '+ Tambah Pesanan',
      closeForm: 'Tutup Borang',
      markPaid: 'Tanda Sudah Bayar',
      save: 'Simpan Pesanan',
      cancel: 'Batal',
      saveExpense: 'Simpan Kos',
      deleteExpense: 'Padam',
    },
    field: {
      customerName: 'Nama Pelanggan',
      customerPlaceholder: 'cth. Kak Ana',
      item: 'Pesanan / Menu',
      itemPlaceholder: 'cth. Nasi Lemak Ayam x2',
      quickMenuLabel: 'Pilihan Menu Pantas (1-Tekan)',
      amount: 'Jumlah (RM)',
      amountPlaceholder: '15.00',
      paymentState: 'Status Bayaran',
      date: 'Tarikh (MYT)',
    },
    expenses: {
      dailyTotalLabel: 'Jumlah Kos Hari Ini',
      dailyTotalNote: 'Catatan manual belanja dapur & bahan untuk tarikh dipilih.',
      formTitle: 'Catat Kos & Belanja Masak',
      quickPresetLabel: 'Kos Dapur Pantas (1-Tekan)',
      labelField: 'Perkara Belanja',
      labelPlaceholder: 'cth. Santan, beras & daun pisang',
      categoryField: 'Kategori Kos',
      amountField: 'Jumlah Kos (RM)',
      listTitle: 'Senarai Kos Hari Ini',
      empty: 'Tiada kos dicatat untuk tarikh ini. Pilih kos pantas atau isi borang di atas.',
      categories: {
        BahanMasak: 'Bahan Masak',
        Pembungkusan: 'Pembungkusan',
        GasUtiliti: 'Gas & Utiliti',
        LainLain: 'Resit / Lain-lain',
      } as Record<ExpenseCategory, string>,
    },
    roi: {
      rangeToday: 'Hari Ini',
      rangeWeek: '7 Hari',
      rangeCaptionToday: 'Kiraan untuk tarikh dipilih',
      rangeCaptionWeek: 'Kiraan 7 hari sehingga tarikh dipilih',
      takingsReceived: 'Hasil Diterima',
      takingsSub: 'Bayaran Sudah Bayar sahaja',
      totalCost: 'Jumlah Kos',
      totalCostSub: 'Bahan, bungkusan & utiliti',
      netProfit: 'Untung Bersih',
      netProfitPositiveSub: 'Lebihan selepas tolak kos',
      netProfitNegativeSub: 'Kos melebihi bayaran diterima',
      roiLabel: 'ROI %',
      roiZeroCostWithTakings: 'Kos RM 0',
      roiZeroCostHint: 'Catat kos dapur untuk kira % ROI',
      roiNoActivity: '0.0%',
      roiNoActivityHint: 'Belum ada bayaran atau kos dicatat',
      roiCalculatedHint: 'Pulangan atas modal kos masak',
      breakEvenTitle: 'Meter Pulang Modal & Margin',
      breakEvenCovered: 'Modal kos telah pulih sepenuhnya',
      breakEvenShortfall: 'Masih belum melepasi kos modal',
      breakEvenNoCost: 'Tiada kos dicatat dalam tempoh ini',
      costCoveredLabel: 'Kos Ditampung',
      marginLabel: 'Margin Untung',
      marginNa: 'Tiada hasil',
      categoryTitle: 'Pecahan Kos Mengikut Kategori',
      categoryEmpty: 'Tiada pecahan kos untuk tempoh ini.',
      impactTitle: 'Impak Niaga Digital (Buku 555)',
      impactUnpaidLabel: 'Belum Bayar Dikesan',
      impactUnpaidSub: 'Tidak tercicir dalam sembang pesanan',
      impactEntriesLabel: 'Rekod Digital Dicatat',
      impactEntriesSub: 'Pesanan + kos tersimpan kemas',
      impactMinutesLabel: 'Anggaran Masa Dijimatkan',
      impactMinutesUnit: 'minit',
      impactEstimateDisclaimer:
        'Anggaran atas peranti berbanding kiraan manual Buku 555 (bukan ukuran rasmi temu bual).',
    },
    empty: {
      noOrders:
        'Tiada pesanan untuk tarikh ini. Tekan "Tambah Pesanan" untuk mula.',
      allPaid: 'Semua pesanan hari ini telah dibayar.',
      noPaidYet: 'Belum ada pesanan berstatus Sudah Bayar untuk tarikh ini.',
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
        reduceMotion: 'Kurangkan Gerakan',
        highContrast: 'Kontras Tinggi',
        reset: 'Set Semula',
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
      title: 'BukuOS',
      subtitle: 'Digital Buku 555',
      privacyNote: '100% on your phone (zero bank accounts / phone numbers)',
    },
    nav: {
      today: 'Today',
      orders: 'Orders',
      expenses: 'Expenses',
      roi: 'Profit & ROI',
      addOrder: 'Add Order',
      back: 'Back',
    },
    header: {
      dateLabel: 'Date (MYT)',
      prevDay: 'Previous day',
      nextDay: 'Next day',
      goToday: 'Today',
      loadSample: 'Load Sample',
      clearSample: 'Clear Sample',
    },
    summary: {
      takingsLabel: "Today's Takings",
      takingsNote: 'Payments collected today (not revenue, not profit).',
      pendingLabel: 'Unpaid',
      paidLabel: 'Paid',
      ordersUnit: 'orders',
      unpaidAmountPrefix: 'Outstanding:',
      reconcileHint: 'Collected orders listed for manual reconciliation.',
    },
    action: {
      addOrder: '+ Add Order',
      closeForm: 'Close Form',
      markPaid: 'Mark as Paid',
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
      quickMenuLabel: 'Quick Menu Chips (1-Tap)',
      amount: 'Amount (RM)',
      amountPlaceholder: '15.00',
      paymentState: 'Payment State',
      date: 'Date (MYT)',
    },
    expenses: {
      dailyTotalLabel: "Today's Total Cost",
      dailyTotalNote: 'Manual kitchen & cooking cost entries for selected date.',
      formTitle: 'Log Cooking Cost & Expense',
      quickPresetLabel: 'Quick Kitchen Cost Presets (1-Tap)',
      labelField: 'Cost Item',
      labelPlaceholder: 'e.g. Coconut milk, rice & banana leaves',
      categoryField: 'Cost Category',
      amountField: 'Cost Amount (RM)',
      listTitle: "Today's Itemised Costs",
      empty: 'No costs logged for this date yet. Tap a quick preset or fill in the form above.',
      categories: {
        BahanMasak: 'Ingredients',
        Pembungkusan: 'Packaging',
        GasUtiliti: 'Gas & Utilities',
        LainLain: 'Receipts / Misc',
      } as Record<ExpenseCategory, string>,
    },
    roi: {
      rangeToday: 'Today',
      rangeWeek: '7 Days',
      rangeCaptionToday: 'Figures for the selected date',
      rangeCaptionWeek: 'Figures across 7 days ending on selected date',
      takingsReceived: 'Cash Collected',
      takingsSub: 'Paid orders collected only',
      totalCost: 'Total Costs',
      totalCostSub: 'Ingredients, packaging & utilities',
      netProfit: 'Net Profit',
      netProfitPositiveSub: 'Surplus after cooking costs',
      netProfitNegativeSub: 'Costs exceed cash collected',
      roiLabel: 'ROI %',
      roiZeroCostWithTakings: 'RM 0 Cost',
      roiZeroCostHint: 'Log cooking costs to compute ROI %',
      roiNoActivity: '0.0%',
      roiNoActivityHint: 'No paid orders or costs logged yet',
      roiCalculatedHint: 'Return on cooking cost outlay',
      breakEvenTitle: 'Break-Even & Margin Meter',
      breakEvenCovered: 'Cooking costs fully covered',
      breakEvenShortfall: 'Below break-even threshold',
      breakEvenNoCost: 'No cooking costs logged in this period',
      costCoveredLabel: 'Cost Covered',
      marginLabel: 'Profit Margin',
      marginNa: 'No takings',
      categoryTitle: 'Cost Breakdown by Category',
      categoryEmpty: 'No category costs recorded for this period.',
      impactTitle: 'Business Impact (Digital Buku 555)',
      impactUnpaidLabel: 'Unpaid RM Caught',
      impactUnpaidSub: 'Tracked so orders are not lost in chat',
      impactEntriesLabel: 'Digital Entries Logged',
      impactEntriesSub: 'Orders + expenses organized on-device',
      impactMinutesLabel: 'Est. Time Saved vs Manual Buku 555',
      impactMinutesUnit: 'mins',
      impactEstimateDisclaimer:
        'On-device estimate vs manual Buku 555 tallying (not official interview timing).',
    },
    empty: {
      noOrders: 'No orders for this date yet. Tap "Add Order" to start.',
      allPaid: 'All orders for this date are paid.',
      noPaidYet: 'No paid orders recorded for this date yet.',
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
        reduceMotion: 'Reduce Motion',
        highContrast: 'High Contrast',
        reset: 'Reset',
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
