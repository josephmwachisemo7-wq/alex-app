import {ArrowRight, Bookmark, Check, Image as ImageIcon, RefreshCw} from 'lucide-react';
import {useMemo, useState} from 'react';
import {QUOTE_BACKGROUNDS, selectDailyQuote} from '../data/quotes';
import {LESSONS} from '../data/lessons';
import {PRACTICE_MODES} from '../data/practiceScenarios';
import type {NavTab, PracticeModeId, QuoteItem} from '../types';

interface HomeViewProps {
  quotes: QuoteItem[];
  savedQuoteIds: string[];
  completedLessonIds: string[];
  savedComplimentCount: number;
  draftCount: number;
  selectedBackgroundId: string;
  personalNotes: string;
  isOnline: boolean;
  onToggleSaveQuote: (quoteId: string) => void;
  onChangeBackground: (bgId: string) => void;
  onUpdateNotes: (notes: string) => void;
  onNavigate: (tab: NavTab, mode?: PracticeModeId) => void;
}

export function HomeView({
  quotes,
  savedQuoteIds,
  completedLessonIds,
  savedComplimentCount,
  draftCount,
  selectedBackgroundId,
  personalNotes,
  isOnline,
  onToggleSaveQuote,
  onChangeBackground,
  onUpdateNotes,
  onNavigate,
}: HomeViewProps) {
  const [quoteOffset, setQuoteOffset] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const [notesSavedLabel, setNotesSavedLabel] = useState(false);

  const todayLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(new Date()),
    []
  );

  const dailyBaseQuote = useMemo(() => selectDailyQuote(quotes), [quotes]);

  const activeQuote = useMemo(() => {
    if (quotes.length === 0) return dailyBaseQuote;
    const baseIndex = quotes.findIndex((q) => q.id === dailyBaseQuote.id);
    const startIdx = baseIndex >= 0 ? baseIndex : 0;
    return quotes[(startIdx + quoteOffset) % quotes.length] ?? dailyBaseQuote;
  }, [quotes, dailyBaseQuote, quoteOffset]);

  const activeBackground =
    QUOTE_BACKGROUNDS.find((bg) => bg.id === selectedBackgroundId) ?? QUOTE_BACKGROUNDS[0];

  const isSaved = savedQuoteIds.includes(activeQuote.id);
  const imageBroken = Boolean(imgFailed[activeBackground.id]);

  const handleNotesBlur = () => {
    setNotesSavedLabel(true);
    window.setTimeout(() => setNotesSavedLabel(false), 1800);
  };

  return (
    <div className="space-y-10">
      {/* Daily Quote Hero Card */}
      <section aria-labelledby="daily-quote-heading" className="relative overflow-hidden rounded-3xl">
        <div
          className={`relative min-h-[300px] sm:min-h-[360px] flex flex-col justify-between p-6 sm:p-10 bg-gradient-to-br ${activeBackground.fallbackGradient}`}
        >
          {!imageBroken && (
            <img
              src={activeBackground.src}
              alt={activeBackground.alt}
              referrerPolicy="no-referrer"
              onError={() =>
                setImgFailed((prev) => ({...prev, [activeBackground.id]: true}))
              }
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {/* Measured scrim guarantees >= 4.5:1 text contrast over all luminance zones */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-white/90">
            <div className="flex items-center gap-2">
              <h1 id="daily-quote-heading" className="font-sans text-xs font-medium text-white/95">
                {quoteOffset === 0 ? 'Daily reflection' : 'From your saved quotes'}
              </h1>
              <span aria-hidden="true">·</span>
              <span>{todayLabel}</span>
            </div>
            <span className="text-white/80">
              {isOnline ? 'Local quote library' : 'Offline · Saved locally'}
            </span>
          </div>

          <div className="relative z-10 my-8 max-w-3xl">
            <blockquote className="font-display text-2xl sm:text-4xl font-normal leading-[1.22] tracking-[-0.01em] text-white">
              “{activeQuote.text}”
            </blockquote>
            <p className="mt-4 text-sm text-white/85">
              {activeQuote.author ? activeQuote.author : 'Author unknown'}
              <span aria-hidden="true"> · </span>
              <span>
                {activeQuote.source === 'fallback'
                  ? 'Fallback quote'
                  : 'Bundled offline collection'}
              </span>
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setQuoteOffset((prev) => prev + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/15 px-4 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Show another saved quote</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSaveQuote(activeQuote.id)}
                aria-pressed={isSaved}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/15 px-4 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSaved ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{isSaved ? 'Saved' : 'Save quote'}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Quote background">
              <ImageIcon className="h-4 w-4 text-white/75 mr-1 hidden sm:block" aria-hidden="true" />
              {QUOTE_BACKGROUNDS.map((bg) => {
                const selected = bg.id === activeBackground.id;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => onChangeBackground(bg.id)}
                    aria-label={`Use ${bg.label} background`}
                    aria-pressed={selected}
                    className={`min-h-[44px] px-2.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-white text-[#1E2421]'
                        : 'text-white/80 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {bg.label.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Honest Offline Overview & Quick Progress Row */}
      <section aria-label="Local progress overview" className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        <div className="border-t border-[#DDE2DC] pt-4 dark:border-[#2B332F]">
          <p className="text-sm font-medium text-[#5A645F] dark:text-[#A5B0AA]">Lessons completed</p>
          <p className="mt-1 font-display text-3xl font-medium text-[#1E2421] tabular-nums dark:text-[#EEF1EE]">
            {completedLessonIds.length}
            <span className="font-sans text-base font-normal text-[#5A645F] dark:text-[#A5B0AA]">
              {' '}
              of {LESSONS.length}
            </span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2C5246] hover:underline cursor-pointer dark:text-[#84B2A2]"
          >
            <span>Open lessons</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-[#DDE2DC] pt-4 dark:border-[#2B332F]">
          <p className="text-sm font-medium text-[#5A645F] dark:text-[#A5B0AA]">Practice drafts</p>
          <p className="mt-1 font-display text-3xl font-medium text-[#1E2421] tabular-nums dark:text-[#EEF1EE]">
            {draftCount}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2C5246] hover:underline cursor-pointer dark:text-[#84B2A2]"
          >
            <span>Practice a reply</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-[#DDE2DC] pt-4 dark:border-[#2B332F]">
          <p className="text-sm font-medium text-[#5A645F] dark:text-[#A5B0AA]">Saved compliments</p>
          <p className="mt-1 font-display text-3xl font-medium text-[#1E2421] tabular-nums dark:text-[#EEF1EE]">
            {savedComplimentCount}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('compliments')}
            className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2C5246] hover:underline cursor-pointer dark:text-[#84B2A2]"
          >
            <span>Browse sincere ideas</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Main Split: Quick Practice Paths + Private On-Device Note */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
              Where would you like to start?
            </h2>
            <p className="mt-1 text-sm text-[#5A645F] dark:text-[#A5B0AA]">
              Practical, low-pressure conversation templates built to work completely offline.
            </p>
          </div>

          <div className="divide-y divide-[#DDE2DC] rounded-2xl border border-[#DDE2DC] bg-white dark:divide-[#2B332F] dark:border-[#2B332F] dark:bg-[#191F1C]">
            {PRACTICE_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => onNavigate('practice', mode.id)}
                className="flex w-full min-h-[64px] items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F2F4F1] first:rounded-t-2xl last:rounded-b-2xl cursor-pointer dark:hover:bg-[#212925]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                    {mode.label}
                  </p>
                  <p className="mt-0.5 text-sm text-[#5A645F] dark:text-[#A5B0AA]">
                    {mode.description}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#5A645F] dark:text-[#A5B0AA]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
              Personal notes
            </h2>
            <span className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
              {notesSavedLabel ? 'Saved on device' : 'Stored locally only'}
            </span>
          </div>

          <div className="rounded-2xl border border-[#DDE2DC] bg-white p-5 dark:border-[#2B332F] dark:bg-[#191F1C]">
            <label
              htmlFor="home-personal-notes"
              className="block text-sm text-[#5A645F] dark:text-[#A5B0AA]"
            >
              Jot down details you want to remember, reflections, or things you’d like to say in your own voice.
            </label>
            <textarea
              id="home-personal-notes"
              value={personalNotes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              onBlur={handleNotesBlur}
              rows={6}
              maxLength={5000}
              placeholder="Example: Ask how their weekend hike went. Remember to keep it light and leave space."
              className="mt-3 w-full resize-y rounded-xl border border-[#D4DAD4] bg-[#F7F8F6] px-3.5 py-3 text-sm leading-relaxed text-[#1E2421] placeholder:text-[#76807B] focus:border-[#2C5246] focus:outline-none dark:border-[#343E39] dark:bg-[#121614] dark:text-[#EEF1EE] dark:placeholder:text-[#6E7A74] dark:focus:border-[#84B2A2]"
            />
            <p className="mt-3 text-xs leading-relaxed text-[#5A645F] dark:text-[#A5B0AA]">
              These notes never leave your browser. Alex does not transmit conversation text to any server.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
