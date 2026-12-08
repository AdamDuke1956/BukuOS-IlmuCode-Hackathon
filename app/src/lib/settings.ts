import type { FontFamily, Settings, TextSize, ThemeMode } from '../types';

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  textSize: 'standard',
  font: 'sans',
  reduceMotion: false,
  highContrast: false,
  underlineLinks: false,
  textSpacing: false,
};

const THEMES: ThemeMode[] = ['system', 'light', 'dark'];
const TEXT_SIZES: TextSize[] = ['standard', 'large', 'xlarge'];
const FONTS: FontFamily[] = ['sans', 'serif'];

export function sanitizeSettings(raw: unknown): Settings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }
  const rec = raw as Record<string, unknown>;
  return {
    theme: THEMES.includes(rec.theme as ThemeMode)
      ? (rec.theme as ThemeMode)
      : DEFAULT_SETTINGS.theme,
    textSize: TEXT_SIZES.includes(rec.textSize as TextSize)
      ? (rec.textSize as TextSize)
      : DEFAULT_SETTINGS.textSize,
    font: FONTS.includes(rec.font as FontFamily)
      ? (rec.font as FontFamily)
      : DEFAULT_SETTINGS.font,
    reduceMotion:
      typeof rec.reduceMotion === 'boolean'
        ? rec.reduceMotion
        : DEFAULT_SETTINGS.reduceMotion,
    highContrast:
      typeof rec.highContrast === 'boolean'
        ? rec.highContrast
        : DEFAULT_SETTINGS.highContrast,
    underlineLinks:
      typeof rec.underlineLinks === 'boolean'
        ? rec.underlineLinks
        : DEFAULT_SETTINGS.underlineLinks,
    textSpacing:
      typeof rec.textSpacing === 'boolean'
        ? rec.textSpacing
        : DEFAULT_SETTINGS.textSpacing,
  };
}

// Theme resolution lives in CSS: [data-theme="system"] follows prefers-color-scheme.
export function applySettings(settings: Settings): void {
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.textsize = settings.textSize;
  root.dataset.font = settings.font;
  root.dataset.motion = settings.reduceMotion ? 'reduce' : 'full';
  root.dataset.contrast = settings.highContrast ? 'high' : 'normal';
  root.dataset.links = settings.underlineLinks ? 'underline' : 'plain';
  root.dataset.textspacing = settings.textSpacing ? 'relaxed' : 'normal';
}
