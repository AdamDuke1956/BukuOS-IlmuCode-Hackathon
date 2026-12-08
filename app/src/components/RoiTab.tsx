import { AlertTriangle, CheckCircle2, Clock, Minus } from 'lucide-react';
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

  const clampedBreakEvenWidth = Math.max(
    0,
    Math.min(100, metrics.breakEvenPct),
  );

  const periodRangeText =
    rangeMode === 'today'
      ? formatDisplayDate(selectedDate, language)
      : `${formatDisplayDate(dates[0], language)} - ${formatDisplayDate(
          dates[dates.length - 1],
          language,
        )}`;

  const hasCost = metrics.costSen > 0;
  const covered = metrics.takingsSen >= metrics.costSen;
  const coverageStatus = !hasCost ? copy.roi.breakEvenNoCost
    : covered ? copy.roi.breakEvenCovered : copy.roi.breakEvenShortfall;
  const CoverageIcon = !hasCost ? Minus : covered ? CheckCircle2 : AlertTriangle;
  const ProfitIcon = isProfitNonNegative ? CheckCircle2 : AlertTriangle;

  return (
    <div className="mx-auto max-w-3xl space-y-5 lg:max-w-none">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="buku-note">{rangeMode === 'today' ? copy.roi.rangeCaptionToday : copy.roi.rangeCaptionWeek}</p>
          <p className="text-lg font-bold">{periodRangeText}</p>
        </div>
        <div role="group" aria-label={language === 'BM' ? 'Tempoh kiraan ROI' : 'ROI period range'} className="flex gap-2">
          {(['today', 'week'] as const).map((mode) => (
            <button key={mode} type="button" className="buku-choice px-4" aria-pressed={rangeMode === mode} onClick={() => setRangeMode(mode)}>
              {mode === 'today' ? copy.roi.rangeToday : copy.roi.rangeWeek}
            </button>
          ))}
        </div>
      </div>

      <section aria-labelledby="net-margin-heading" className="buku-ledger-card">
        <div className="grid items-start gap-5 p-4 sm:p-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 id="net-margin-heading" className="buku-heading">{copy.roi.netProfit}</h2>
            <p className={`buku-figure buku-double-rule ${isProfitNonNegative ? 'text-[var(--buku-ok-ink)]' : 'text-[var(--buku-danger-ink)]'}`}>
              {formatRmFromSen(metrics.netProfitSen)}
            </p>
            <p className="buku-note flex items-center gap-2"><ProfitIcon size={16} aria-hidden="true" />
              {isProfitNonNegative ? copy.roi.netProfitPositiveSub : copy.roi.netProfitNegativeSub}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--buku-control-border)] bg-[var(--buku-button)] px-4 py-3 md:col-span-5">
            <h3 className="font-bold">{copy.roi.roiLabel}</h3>
            <p className="my-1 text-2xl font-bold tabular-nums">{roiDisplay}</p>
            <p className="buku-note">{roiHint}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 border-t border-[var(--buku-rule-line)] p-4 sm:px-6">
          <div>
            <h3 className="font-bold">{copy.roi.takingsReceived}</h3>
            <p className="text-lg font-bold tabular-nums">+ {formatRmFromSen(metrics.takingsSen)}</p>
            <p className="buku-note">{copy.roi.takingsSub}</p>
          </div>
          <div className="border-l border-[var(--buku-rule-line)] pl-4">
            <h3 className="font-bold">{copy.roi.totalCost}</h3>
            <p className="text-lg font-bold text-[var(--buku-danger-ink)] tabular-nums">− {formatRmFromSen(metrics.costSen)}</p>
            <p className="buku-note">{copy.roi.totalCostSub}</p>
          </div>
        </div>
      </section>

      <div className="buku-spread">
        <div className="space-y-5 lg:col-span-7">
          <section className="buku-ledger-card p-4 sm:p-5">
            <h2 className="buku-heading">{copy.roi.breakEvenTitle}</h2>
            <span className={`buku-stamp my-3 ${!hasCost ? 'bg-[var(--buku-button)] text-[var(--buku-ink-muted)]' : covered ? 'bg-[var(--buku-ok-bg)] text-[var(--buku-ok-ink)]' : 'bg-[var(--buku-warn-bg)] text-[var(--buku-warn-ink)]'}`}>
              <CoverageIcon size={15} aria-hidden="true" />{coverageStatus}
            </span>
            <div role="progressbar" aria-valuenow={clampedBreakEvenWidth} aria-valuemin={0} aria-valuemax={100}
              aria-valuetext={`${metrics.breakEvenPct}%`} aria-label={copy.roi.costCoveredLabel}
              className="h-4 overflow-hidden rounded-sm border border-[var(--buku-control-border)] bg-[#ECE1CA]">
              <div className={`h-full ${covered ? 'bg-[#166534]' : 'bg-[#9A3412]'}`} style={{ width: `${clampedBreakEvenWidth}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm font-bold tabular-nums">
              <span>{copy.roi.costCoveredLabel}: {metrics.breakEvenPct}%</span>
              <span>{copy.roi.marginLabel}: {metrics.marginPercent === null ? copy.roi.marginNa : `${metrics.marginPercent.toFixed(1)}%`}</span>
            </div>
          </section>
          <section className="buku-ledger-card p-4 sm:p-5">
            <h2 className="buku-heading">{copy.roi.categoryTitle}</h2>
            {!hasCost ? <p className="mt-3">{copy.roi.categoryEmpty}</p> : (
              <ul className="buku-ruled-list mt-2">
                {metrics.categoryBreakdown.map((row) => (
                  <li key={row.category} className="py-3">
                    <div className="mb-1 flex flex-wrap justify-between gap-x-3">
                      {copy.expenses.categories[row.category]}<strong className="tabular-nums">{formatRmFromSen(row.sen)} ({row.sharePct}%)</strong>
                    </div>
                    <div className="h-2 bg-[var(--buku-button)]" aria-hidden="true">
                      <div className="h-full bg-[#8B261D]" style={{ width: `${Math.min(100, row.sharePct)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <section className="buku-ledger-card px-4 sm:px-5 lg:col-span-5">
          <h2 className="buku-heading border-b border-[var(--buku-rule-line)] py-4">{copy.roi.impactTitle}</h2>
          <dl className="buku-ruled-list">
            <div className={`my-3 rounded-md p-3 ${metrics.unpaidCaughtCount > 0 ? 'bg-[var(--buku-warn-bg)] text-[var(--buku-warn-ink)]' : 'bg-[var(--buku-button)]'}`}>
              <dt className="flex items-center gap-2 font-semibold"><Clock size={16} aria-hidden="true" />{copy.roi.impactUnpaidLabel}</dt>
              <dd>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="text-xl">{formatRmFromSen(metrics.unpaidCaughtSen)}</strong>
                  <span className="text-sm">{metrics.unpaidCaughtCount} {copy.summary.ordersUnit}</span>
                </div>
                <p className="mt-1 text-sm">{copy.roi.impactUnpaidSub}</p>
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-semibold">{copy.roi.impactEntriesLabel}</dt>
              <dd><strong className="text-2xl">{metrics.digitalEntriesCount}</strong><p className="buku-note mt-1">{copy.roi.impactEntriesSub}</p></dd>
            </div>
            <div className="py-4">
              <dt className="font-semibold">{copy.roi.impactMinutesLabel}</dt>
              <dd><strong className="text-2xl">~{metrics.estimatedMinutesSaved} {copy.roi.impactMinutesUnit}</strong>
                <p className="buku-note mt-1">{copy.roi.impactEstimateDisclaimer}</p>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
