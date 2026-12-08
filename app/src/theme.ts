import { defineTheme } from '@astryxdesign/core/theme';
import { chocolateTheme } from '@astryxdesign/theme-chocolate/built';

// Keeps the printed Buku 555 identity: maroon primary, gold highlight, warm paper.
export const bukuTheme = defineTheme({
  extends: chocolateTheme,
  name: 'buku-555',
  tokens: {
    '--color-accent': ['#8b261d', '#c94a38'],
    '--color-on-accent': ['#fffdf8', '#fffdf8'],
    '--color-text-accent': ['#8b261d', '#f0b3a6'],
    '--color-icon-accent': ['#8b261d', '#f0b3a6'],
    '--color-accent-muted': ['#f6e7e4', '#3a1c1a'],
    '--color-background-body': ['#f7f1e3', '#14100e'],
    '--color-background-surface': ['#f7f1e3', '#14100e'],
    '--color-background-card': ['#fffdf8', '#1f1a17'],
    '--color-background-muted': ['#f3ead8', '#2a2320'],
    '--color-text-primary': ['#1f1a17', '#f4ece0'],
    '--color-text-secondary': ['#3f352e', '#c6b6a6'],
    '--color-border-control': ['#85735b', '#6b5b4f'],
    '--color-border-emphasized': ['#cbbca3', '#4a3f38'],
    '--color-error': ['#991b1b', '#b91c1c'],
    '--color-on-error': ['#fffdf8', '#fffdf8'],
    '--font-family-heading': [
      '"Albert Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      '"Albert Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    ],
  },
});
