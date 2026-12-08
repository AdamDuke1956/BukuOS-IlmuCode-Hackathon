import { Button } from '@astryxdesign/core/Button';
import { useState } from 'react';
import type { CopyBundle } from '../i18n/dictionary';
import { formatDisplayDate, getDateWindow } from '../lib/date';
import { computeFinancialMetrics, formatRmFromSen } from '../lib/money';
import type { Expense, Language, Order, RangeMode } from '../types';

interface RoiTabProps {
  language: Language;
  copy: CopyBundle;
  selectedDate: string;
  orders: Order[];
  expenses: Expense[];
}

export function RoiTab({
  language,
  copy,
  selectedDate,
  orders,
  expenses,
}: RoiTabProps) {
  const [rangeMode, setRangeMode] = useState<RangeMode>('today');

  const dates =
    rangeMode === 'today' ? [selectedDate] : getDateWindow(selectedDate, 7);

  const metrics = computeFinancialMetrics(orders, expenses, dates);
  const isProfitNonNegative = metrics.netProfitSen >= 0;

  let roiDisplay: string;
  let roiHint: string;
  if (metrics.roiStatus === 'calculated' && metrics.roiPercent !== null) {
    const prefix = metrics.roiPercent > 0 ? '+' : '';
    roiDisplay = `${prefix}${metrics.roiPercent.toFixed(1)}%`;
    roiHint = copy.roi.roiCalculatedHint;
  } else if (metrics.roiStatus === 'zero_cost_positive') {
    roiDisplay = copy.roi.roiZeroCostWithTakings;
    roiHint = copy.roi.roiZeroCostHint;
  } else {
    roiDisplay = copy.roi.roiNoActivity;
    roiHint = copy.roi.roiNoActivityHint;
  }

  const periodRangeText =
    rangeMode === 'today'
      ? formatDisplayDate(selectedDate, language)
      : `${formatDisplayDate(dates[0], language)} - ${formatDisplayDate(
          dates[dates.length - 1],
          language,
        )}`;

  const hasCost = metrics.costSen > 0;
  const covered = metrics.takingsSen >= metrics.costSen;
  const coverageStatus = !hasCost
    ? copy.roi.breakEvenNoCost
    : covered
      ? copy.roi.breakEvenCovered
      : copy.roi.breakEvenShortfall;

  return (
    <div className="mx-auto max-w-3xl space-y-5 lg:max-w-none">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="buku-note">
            {rangeMode === 'today'
              ? copy.roi.rangeCaptionToday
              : copy.roi.rangeCaptionWeek}
          </p>
          <p className="text-lg font-bold">{periodRangeText}</p>
        </div>
        <div
          role="group"
          aria-label={
            language === 'BM' ? 'Tempoh kiraan untung' : 'Profit period range'
          }
          className="flex gap-2"
        >
          {(['today', 'week'] as const).map((mode) => (
            <Button
              key={mode}
              label={mode === 'today' ? copy.roi.rangeToday : copy.roi.rangeWeek}
              variant={rangeMode === mode ? 'primary' : 'secondary'}
              aria-pressed={rangeMode === mode}
              onClick={() => setRangeMode(mode)}
            />
          ))}
        </div>
      </div>

      <section aria-labelledby="net-margin-heading" className="buku-ledger-card">
        <div className="p-4 sm:p-6">
          <h2 id="net-margin-heading" className="buku-heading">
            {copy.roi.netProfit}
          </h2>
          <p
            className={`buku-figure buku-double-rule ${
              isProfitNonNegative
                ? 'text-[var(--buku-ok-ink)]'
                : 'text-[var(--buku-danger-ink)]'
            }`}
          >
            {formatRmFromSen(metrics.netProfitSen)}
          </p>
          <p className="buku-note">
            {isProfitNonNegative
              ? copy.roi.netProfitPositiveSub
              : copy.roi.netProfitNegativeSub}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-[var(--buku-rule-line)] p-4 sm:px-6">
          <div>
            <h3 className="font-bold">{copy.roi.takingsReceived}</h3>
            <p className="text-xl font-bold tabular-nums">
              + {formatRmFromSen(metrics.takingsSen)}
            </p>
            <p className="buku-note">{copy.roi.takingsSub}</p>
          </div>
          <div className="border-l border-[var(--buku-rule-line)] pl-4">
            <h3 className="font-bold">{copy.roi.totalCost}</h3>
            <p className="text-xl font-bold text-[var(--buku-danger-ink)] tabular-nums">
              − {formatRmFromSen(metrics.costSen)}
            </p>
            <p className="buku-note">{copy.roi.totalCostSub}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-[var(--buku-rule-line)] bg-[var(--buku-cream)] p-4 sm:px-6">
          <div>
            <h3 className="font-bold">{copy.roi.roiLabel}</h3>
            <p className="text-xl font-bold tabular-nums">{roiDisplay}</p>
            <p className="buku-note">{roiHint}</p>
          </div>
          <div className="border-l border-[var(--buku-rule-line)] pl-4">
            <h3 className="font-bold">{copy.roi.breakEvenTitle}</h3>
            <p className="text-xl font-bold tabular-nums">
              {metrics.breakEvenPct}%
            </p>
            <p className="buku-note">{coverageStatus}</p>
          </div>
        </div>
      </section>

      <div className="buku-spread">
        <section className="buku-ledger-card p-4 sm:p-5 lg:col-span-7">
          <h2 className="buku-heading">{copy.roi.categoryTitle}</h2>
          {!hasCost ? (
            <p className="mt-3 text-[var(--buku-ink-muted)]">{copy.roi.categoryEmpty}</p>
          ) : (
            <ul className="buku-ruled-list mt-2">
              {metrics.categoryBreakdown.map((row) => (
                <li key={row.category} className="py-3">
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <span className="font-semibold">
                      {copy.expenses.categories[row.category]}
                    </span>
                    <strong className="tabular-nums">
                      {formatRmFromSen(row.sen)} ({row.sharePct}%)
                    </strong>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={Math.min(100, row.sharePct)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={copy.expenses.categories[row.category]}
                    className="h-2.5 overflow-hidden rounded-sm bg-[var(--buku-button)]"
                  >
                    <div
                      className="h-full bg-[var(--buku-maroon)]"
                      style={{ width: `${Math.min(100, row.sharePct)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="buku-ledger-card px-4 sm:px-5 lg:col-span-5">
          <h2 className="buku-heading border-b border-[var(--buku-rule-line)] py-4">
            {copy.roi.impactTitle}
          </h2>
          <dl className="buku-ruled-list">
            <div className="py-4">
              <dt className="font-semibold">{copy.roi.impactUnpaidLabel}</dt>
              <dd className="mt-1 flex items-baseline justify-between gap-2">
                <strong
                  className={`text-xl tabular-nums ${
                    metrics.unpaidCaughtCount > 0 ? 'text-[var(--buku-warn-line)]' : ''
                  }`}
                >
                  {formatRmFromSen(metrics.unpaidCaughtSen)}
                </strong>
                <span className="text-base text-[var(--buku-ink-muted)]">
                  {metrics.unpaidCaughtCount} {copy.summary.ordersUnit}
                </span>
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-semibold">{copy.roi.impactEntriesLabel}</dt>
              <dd className="mt-1 flex items-baseline justify-between gap-2">
                <strong className="text-xl tabular-nums">
                  {metrics.digitalEntriesCount}
                </strong>
                <span className="text-base text-[var(--buku-ink-muted)]">
                  {copy.roi.impactEntriesSub}
                </span>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
