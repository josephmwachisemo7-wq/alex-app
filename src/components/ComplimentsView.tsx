import {Bookmark, Check, Copy, Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import {COMPLIMENT_CATEGORIES, COMPLIMENT_IDEAS} from '../data/compliments';
import type {ComplimentCategory} from '../types';

interface ComplimentsViewProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function ComplimentsView({savedIds, onToggleSave}: ComplimentsViewProps) {
  const [category, setCategory] = useState<'all' | ComplimentCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COMPLIMENT_IDEAS.filter((item) => {
      if (showSavedOnly && !savedIds.includes(item.id)) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (!query) return true;
      return (
        item.situation.toLowerCase().includes(query) ||
        item.example.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [category, searchQuery, showSavedOnly, savedIds]);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1E2421] dark:text-[#EEF1EE]">
          Sincere compliments
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A645F] dark:text-[#A5B0AA]">
          Thoughtful ideas focused on choices, effort, humor, and character—along with context on when they feel natural and how to respond warmly if someone shrugs them off.
        </p>
      </header>

      {/* Filters and Search */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7670] dark:text-[#8E9A94]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search situations or wording"
              aria-label="Search compliment ideas"
              className="min-h-[44px] w-full rounded-xl border border-[#D4DAD4] bg-white pl-10 pr-4 text-sm text-[#1E2421] placeholder:text-[#76807B] focus:border-[#2C5246] focus:outline-none dark:border-[#343E39] dark:bg-[#191F1C] dark:text-[#EEF1EE] dark:placeholder:text-[#6E7A74]"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowSavedOnly((prev) => !prev)}
            aria-pressed={showSavedOnly}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showSavedOnly
                ? 'bg-[#2C5246] text-white dark:bg-[#84B2A2] dark:text-[#121614]'
                : 'border border-[#DDE2DC] bg-white text-[#3F4944] hover:bg-[#EEF0EC] dark:border-[#2B332F] dark:bg-[#191F1C] dark:text-[#CBD3CE] dark:hover:bg-[#232B27]'
            }`}
          >
            <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Saved ({savedIds.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Compliment categories">
          {COMPLIMENT_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat.id)}
                className={`min-h-[40px] rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#E8F0EC] text-[#1E3B31] ring-1 ring-[#2C5246] dark:bg-[#243730] dark:text-[#D5E8E1] dark:ring-[#84B2A2]'
                    : 'bg-[#EEF0EC] text-[#46504B] hover:bg-[#E2E6E0] dark:bg-[#212925] dark:text-[#B9C3BD] dark:hover:bg-[#2A342F]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD3CC] p-8 text-center dark:border-[#343E39]">
          <p className="text-base font-medium text-[#1E2421] dark:text-[#EEF1EE]">
            No compliments match this filter
          </p>
          <p className="mt-1 text-sm text-[#5A645F] dark:text-[#A5B0AA]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchQuery('');
              setShowSavedOnly(false);
            }}
            className="mt-4 min-h-[44px] rounded-xl bg-[#2C5246] px-4 text-sm font-medium text-white cursor-pointer dark:bg-[#84B2A2] dark:text-[#121614]"
          >
            Show all ideas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 items-stretch">
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DDE2DC] bg-white p-6 dark:border-[#2B332F] dark:bg-[#191F1C]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#5A645F] capitalize dark:text-[#A5B0AA]">
                        {item.category} · {item.situation}
                      </p>
                      <blockquote className="font-display text-xl font-normal leading-snug text-[#1E2421] dark:text-[#EEF1EE]">
                        “{item.example}”
                      </blockquote>
                    </div>
                  </div>

                  <div className="space-y-2.5 border-t border-[#E6EBE5] pt-4 text-sm leading-relaxed dark:border-[#2B332F]">
                    <p className="text-[#46504B] dark:text-[#C4CDC8]">
                      <strong className="font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                        When it fits:{' '}
                      </strong>
                      {item.whenItFits}
                    </p>
                    <p className="text-[#46504B] dark:text-[#C4CDC8]">
                      <strong className="font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                        Why it feels sincere:{' '}
                      </strong>
                      {item.whyItFeelsSincere}
                    </p>
                    <p className="text-[#5A645F] dark:text-[#A5B0AA]">
                      <strong className="font-medium text-[#1E2421] dark:text-[#EEF1EE]">
                        If it isn’t welcomed:{' '}
                      </strong>
                      {item.ifNotWelcomed}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(item.example, item.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F2F4F1] px-3.5 text-sm font-medium text-[#1E2421] transition-colors hover:bg-[#E4E9E2] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#222A26] dark:text-[#EEF1EE] dark:hover:bg-[#2C3631]"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-4 w-4 text-[#2C5246] dark:text-[#84B2A2]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSaved
                        ? 'text-[#2C5246] bg-[#E8F0EC] dark:text-[#D5E8E1] dark:bg-[#243730]'
                        : 'text-[#5A645F] hover:text-[#1E2421] hover:bg-[#F2F4F1] dark:text-[#A5B0AA] dark:hover:text-[#EEF1EE] dark:hover:bg-[#222A26]'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
