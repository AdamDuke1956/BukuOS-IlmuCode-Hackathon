import type { Language, ListDateRange } from '../types';

export const MYT_TIMEZONE = 'Asia/Kuala_Lumpur';

/**
 * Computes local Malaysia Time (Asia/Kuala_Lumpur, UTC+8) calendar date in YYYY-MM-DD.
 * Never uses Date.prototype.toISOString(), avoiding the 00:00-07:59 MYT yesterday bug.
 */
export function getMytToday(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: MYT_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(now);
  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;

  if (year && month && day) {
    return `${year}-${month}-${day}`;
  }

  // Fallback manual UTC+8 arithmetic if Intl parts are unexpectedly incomplete
  const mytMs = now.getTime() + 8 * 60 * 60 * 1000;
  const mytDate = new Date(mytMs);
  const y = mytDate.getUTCFullYear();
  const m = String(mytDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(mytDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [yStr, mStr, dStr] = value.split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const check = new Date(Date.UTC(year, month - 1, day));
  return (
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day
  );
}

export function shiftDateString(dateStr: string, deltaDays: number): string {
  if (!isValidDateString(dateStr)) {
    return getMytToday();
  }
  const [yStr, mStr, dStr] = dateStr.split('-');
  const shifted = new Date(
    Date.UTC(Number(yStr), Number(mStr) - 1, Number(dStr) + deltaDays),
  );
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDateWindow(endDateStr: string, days: number): string[] {
  const count = Math.max(1, Math.floor(days));
  const dates: string[] = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    dates.push(shiftDateString(endDateStr, -i));
  }
  return dates;
}

export function getMonthDates(dateStr: string): string[] {
  const valid = isValidDateString(dateStr) ? dateStr : getMytToday();
  const [yStr, mStr] = valid.split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const dates: string[] = [];
  for (let day = 1; day <= daysInMonth; day += 1) {
    dates.push(`${yStr}-${mStr}-${String(day).padStart(2, '0')}`);
  }
  return dates;
}

export function getFilterDates(
  selectedDate: string,
  range: ListDateRange,
): string[] {
  if (range === 'week') {
    return getDateWindow(selectedDate, 7);
  }
  if (range === 'month') {
    return getMonthDates(selectedDate);
  }
  return [selectedDate];
}

export function formatDisplayDate(dateStr: string, lang: Language): string {
  if (!isValidDateString(dateStr)) {
    return dateStr;
  }
  const [yStr, mStr, dStr] = dateStr.split('-');
  const utcMidday = new Date(
    Date.UTC(Number(yStr), Number(mStr) - 1, Number(dStr), 12, 0, 0),
  );
  return new Intl.DateTimeFormat(lang === 'BM' ? 'ms-MY' : 'en-MY', {
    timeZone: 'UTC',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(utcMidday);
}
