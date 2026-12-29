import {BUNDLED_QUOTES, FALLBACK_QUOTE, QUOTE_BACKGROUNDS} from '../data/quotes';
import type {LocalStoreData, PracticeDraft, QuoteItem, UserPreferences} from '../types';

const STORAGE_KEY = 'alex_companion_local_v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'system',
  defaultTone: 'warm',
  quoteBackgroundId: QUOTE_BACKGROUNDS[0].id,
  reduceMotion: false,
  optionalSyncNoticeAck: false,
};

export function createDefaultStore(): LocalStoreData {
  return {
    preferences: {...DEFAULT_PREFERENCES},
    cachedQuotes: [...BUNDLED_QUOTES],
    savedQuoteIds: [],
    savedComplimentIds: [],
    completedLessonIds: [],
    drafts: [],
    personalNotes: '',
    quoteSync: {
      lastAttemptAt: null,
      lastSuccessAt: null,
      status: 'local-only',
      message: 'Using bundled local quotes. Cloud sync is not configured.',
    },
  };
}

/**
 * Validates and deduplicates quote candidates before saving to local cache.
 * Ensures malformed remote data can never break offline rendering.
 */
export function validateAndDedupeQuotes(candidates: unknown[]): QuoteItem[] {
  const seen = new Set<string>();
  const validated: QuoteItem[] = [];

  for (const item of candidates) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as Record<string, unknown>;
    const text = typeof raw.text === 'string' ? raw.text.trim() : '';
    if (text.length < 10 || text.length > 360) continue;

    const normalizedKey = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!normalizedKey || seen.has(normalizedKey)) continue;
    seen.add(normalizedKey);

    const author =
      typeof raw.author === 'string' && raw.author.trim().length > 0
        ? raw.author.trim().slice(0, 80)
        : null;

    const category =
      raw.category === 'presence' ||
      raw.category === 'kindness' ||
      raw.category === 'courage' ||
      raw.category === 'listening'
        ? raw.category
        : 'presence';

    const source =
      raw.source === 'synced' || raw.source === 'fallback' ? raw.source : 'bundled';

    const id =
      typeof raw.id === 'string' && raw.id.trim().length > 0
        ? raw.id.trim().slice(0, 64)
        : `q-${normalizedKey.slice(0, 16)}`;

    validated.push({id, text, author, category, source});
  }

  return validated.length > 0 ? validated : [FALLBACK_QUOTE];
}

export function loadLocalStore(): {data: LocalStoreData; error: string | null} {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {data: createDefaultStore(), error: null};
    }

    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    const defaults = createDefaultStore();

    const mergedPrefs: UserPreferences = {
      theme:
        parsed.preferences?.theme === 'light' ||
        parsed.preferences?.theme === 'dark' ||
        parsed.preferences?.theme === 'system'
          ? parsed.preferences.theme
          : defaults.preferences.theme,
      defaultTone:
        parsed.preferences?.defaultTone === 'warm' ||
        parsed.preferences?.defaultTone === 'playful' ||
        parsed.preferences?.defaultTone === 'direct' ||
        parsed.preferences?.defaultTone === 'calm'
          ? parsed.preferences.defaultTone
          : defaults.preferences.defaultTone,
      quoteBackgroundId:
        typeof parsed.preferences?.quoteBackgroundId === 'string' &&
        QUOTE_BACKGROUNDS.some((bg) => bg.id === parsed.preferences?.quoteBackgroundId)
          ? parsed.preferences.quoteBackgroundId
          : defaults.preferences.quoteBackgroundId,
      reduceMotion: Boolean(parsed.preferences?.reduceMotion),
      optionalSyncNoticeAck: Boolean(parsed.preferences?.optionalSyncNoticeAck),
    };

    const cachedQuotes = Array.isArray(parsed.cachedQuotes)
      ? validateAndDedupeQuotes(parsed.cachedQuotes)
      : defaults.cachedQuotes;

    const drafts: PracticeDraft[] = Array.isArray(parsed.drafts)
      ? parsed.drafts
          .filter(
            (d): d is PracticeDraft =>
              Boolean(d) &&
              typeof d.id === 'string' &&
              typeof d.scenarioId === 'string' &&
              typeof d.text === 'string'
          )
          .slice(0, 50)
      : [];

    return {
      data: {
        preferences: mergedPrefs,
        cachedQuotes,
        savedQuoteIds: Array.isArray(parsed.savedQuoteIds)
          ? parsed.savedQuoteIds.filter((id): id is string => typeof id === 'string')
          : [],
        savedComplimentIds: Array.isArray(parsed.savedComplimentIds)
          ? parsed.savedComplimentIds.filter((id): id is string => typeof id === 'string')
          : [],
        completedLessonIds: Array.isArray(parsed.completedLessonIds)
          ? parsed.completedLessonIds.filter((id): id is string => typeof id === 'string')
          : [],
        drafts,
        personalNotes: typeof parsed.personalNotes === 'string' ? parsed.personalNotes.slice(0, 5000) : '',
        quoteSync: parsed.quoteSync ?? defaults.quoteSync,
      },
      error: null,
    };
  } catch {
    return {
      data: createDefaultStore(),
      error: 'Could not read saved local data. Starting with defaults.',
    };
  }
}

export function saveLocalStore(data: LocalStoreData): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return null;
  } catch {
    return 'Storage quota reached or unavailable. Changes may not persist after closing.';
  }
}

export function clearLocalStore(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors in restricted browser contexts.
  }
}

export function estimateStorageBytes(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? new Blob([raw]).size : 0;
  } catch {
    return 0;
  }
}
