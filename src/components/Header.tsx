import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CopyBundle } from '../i18n/dictionary';
import { formatDisplayDate } from '../lib/date';
import type { Language } from '../types';

interface HeaderProps {
  language: Language;
  copy: CopyBundle;
  selectedDate: string;
  todayMyt: string;
  hasSample: boolean;
  onToggleLanguage: (lang: Language) => void;
  onSelectDate: (date: string) => void;
  onPrevDate: () => void;
  onNextDate: () => void;
  onGoToday: () => void;
  onLoadSample: () => void;
  onClearSample: () => void;
}

export function Header({
  language,
  copy,
  selectedDate,
  todayMyt,
  hasSample,
  onToggleLanguage,
  onSelectDate,
  onPrevDate,
  onNextDate,
  onGoToday,
  onLoadSample,
  onClearSample,
}: HeaderProps) {
  const isToday = selectedDate === todayMyt;

  const utilityButton = 'min-h-11 rounded-lg border border-[#F8E7D8] bg-[#6E1D16] px-2.5 text-sm font-semibold hover:bg-[#5E1610]';
  const dayButton = 'grid size-11 place-items-center rounded-lg bg-[#FFFDF8] text-[#1F1A17] hover:bg-[#F3EAD8]';

  return (
    <header className="buku-cover">
      <div className="mx-auto max-w-6xl px-3 py-3 sm:px-5 sm:py-4">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="buku-serif grid size-11 shrink-0 place-items-center rounded-md border-[3px] border-double border-[#8B261D] bg-[#FFFDF8] text-lg font-bold text-[#8B261D] outline outline-[#FFFDF8]">555</span>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h1 className="buku-serif text-2xl leading-tight font-bold sm:text-3xl">{copy.brand.title}</h1>
              <span className="text-sm font-semibold text-[#FDE68A]">{copy.brand.subtitle}</span>
            </div>
          </div>
          <div role="group" aria-label={copy.header.langSwitchLabel} className="flex gap-2 rounded-lg bg-[#5E1610] p-1">
            {(['BM', 'EN'] as const).map((lang) => (
              <button key={lang} type="button" aria-pressed={language === lang} onClick={() => onToggleLanguage(lang)}
                className="min-h-11 min-w-12 rounded-md text-sm font-bold aria-pressed:bg-[#FFFDF8] aria-pressed:text-[#8B261D]">{lang}</button>
            ))}
          </div>
          <p className="col-span-2 text-[13px] leading-snug text-[#F8E7D8] sm:pl-14 sm:text-sm">{copy.brand.privacyNote}</p>
        </div>

        <div className="mt-3 flex flex-col gap-2 border-t border-[#B15F52] pt-3 md:flex-row md:items-center md:justify-between">
          <div className="grid grid-cols-[44px_minmax(0,1fr)_44px_auto] items-center gap-2 sm:flex">
            <button type="button" className={dayButton} onClick={onPrevDate} aria-label={copy.header.prevDay}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <label className="buku-date-field flex min-w-0 items-center rounded-lg border border-[#85735B] bg-[#FFFDF8] px-1.5 text-[#1F1A17]">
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
          <div className="flex flex-wrap items-center gap-2">
            <time dateTime={selectedDate} className="mr-auto text-sm font-semibold text-[#F8E7D8] md:mr-3">{formatDisplayDate(selectedDate, language)}</time>
            <button type="button" className={utilityButton} onClick={onLoadSample}>{copy.header.loadSample}</button>
            {hasSample && <button type="button" className={utilityButton} onClick={onClearSample}>{copy.header.clearSample}</button>}
          </div>
        </div>
      </div>
    </header>
  );
}
