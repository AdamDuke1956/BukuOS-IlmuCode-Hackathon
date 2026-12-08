import { Calendar, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { CopyBundle } from '../i18n/dictionary';
import { formatDisplayDate } from '../lib/date';
import type { Language } from '../types';

interface HeaderProps {
  language: Language;
  copy: CopyBundle;
  pageTitle: string;
  selectedDate: string;
  todayMyt: string;
  hasSample: boolean;
  onSelectDate: (date: string) => void;
  onPrevDate: () => void;
  onNextDate: () => void;
  onGoToday: () => void;
  onToggleDemo: () => void;
}

export function Header({
  language,
  copy,
  pageTitle,
  selectedDate,
  todayMyt,
  hasSample,
  onSelectDate,
  onPrevDate,
  onNextDate,
  onGoToday,
  onToggleDemo,
}: HeaderProps) {
  const isToday = selectedDate === todayMyt;
  const [dateOpen, setDateOpen] = useState(false);
  const displayDate = formatDisplayDate(selectedDate, language);

  const dayButton = 'grid size-11 shrink-0 place-items-center rounded-lg bg-[#FFFDF8] text-[#1F1A17] hover:bg-[#F3EAD8]';

  return (
    <header className="buku-cover">
      <div className="mx-auto max-w-6xl px-3 py-3 sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="buku-serif grid size-11 shrink-0 place-items-center rounded-md border-[3px] border-double border-[#8B261D] bg-[#FFFDF8] text-lg font-bold text-[#8B261D] outline outline-[#FFFDF8]">555</span>
            <p className="buku-serif text-xl leading-tight font-bold text-[var(--buku-on-maroon)] sm:text-2xl">{copy.brand.title}</p>
          </div>
          <button type="button" aria-pressed={hasSample} onClick={onToggleDemo}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-bold text-[#1F1A17] ${hasSample ? 'bg-[#FDE68A]' : 'bg-[#FFFDF8] hover:bg-[#F3EAD8]'}`}>
            {hasSample && <Check size={16} aria-hidden="true" />}
            {copy.header.demo}
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <h1 className="buku-serif min-w-0 flex-1 text-2xl leading-tight font-bold text-[var(--buku-on-maroon)] sm:text-3xl">{pageTitle}</h1>
          <button type="button" aria-expanded={dateOpen} aria-controls="header-date-picker"
            aria-label={`${copy.header.dateLabel}: ${displayDate}`}
            onClick={() => setDateOpen((open) => !open)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-bold text-[#1F1A17] ${dateOpen ? 'bg-[#FDE68A]' : 'bg-[#FFFDF8] hover:bg-[#F3EAD8]'}`}>
            <Calendar size={16} aria-hidden="true" />
            {displayDate}
          </button>
        </div>

        {dateOpen && (
          <div id="header-date-picker" className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#B15F52] pt-3">
            <time dateTime={selectedDate} className="mr-auto text-sm font-semibold text-[#F8E7D8]">{displayDate}</time>
            <button type="button" className={dayButton} onClick={onPrevDate} aria-label={copy.header.prevDay}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <label className="buku-date-field flex min-w-[9rem] flex-1 items-center rounded-lg border border-[#85735B] bg-[#FFFDF8] px-1.5 text-[#1F1A17] sm:flex-none">
              <input aria-label={copy.header.dateLabel} type="date" value={selectedDate}
                onChange={(e) => { if (e.target.value) onSelectDate(e.target.value); }}
                className="min-h-11 w-full min-w-0 text-base font-semibold sm:w-36" />
            </label>
            <button type="button" className={dayButton} onClick={onNextDate} aria-label={copy.header.nextDay}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button type="button" disabled={isToday} onClick={onGoToday}
              className="min-h-11 rounded-lg border border-[#FDE68A] bg-[#FDE68A] px-2.5 text-sm font-bold text-[#1F1A17] disabled:border-[#F8E7D8] disabled:bg-[#6E1D16] disabled:text-[#F8E7D8]">{copy.header.goToday}</button>
          </div>
        )}
      </div>
    </header>
  );
}
