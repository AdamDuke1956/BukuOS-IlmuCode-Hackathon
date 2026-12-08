import { getCopy } from '../i18n/dictionary';
import type { Language, Order } from '../types';
import { formatDisplayDate } from './date';
import { formatRm } from './money';

/**
 * Formats a clean, itemized plain-text receipt ready for WhatsApp or clipboard paste.
 */
export function formatOrderReceipt(order: Order, language: Language): string {
  const copy = getCopy(language);
  const statusText =
    order.paymentState === 'SudahBayar'
      ? copy.summary.paidLabel
      : copy.summary.pendingLabel;

  const itemLines = order.item
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => `- ${part}`);

  const lines = [
    copy.receipt.title,
    `${copy.receipt.customer}: ${order.customerName}`,
    `${copy.receipt.date}: ${formatDisplayDate(order.date, language)}`,
    `${copy.receipt.items}:`,
    ...(itemLines.length > 0 ? itemLines : [`- ${order.item}`]),
    `${copy.receipt.total}: ${formatRm(order.amount)}`,
    `${copy.receipt.status}: ${statusText}`,
    copy.receipt.thankYou,
  ];

  return lines.join('\n');
}

/**
 * Copies plain text to clipboard, falling back to a temporary textarea when needed.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}
