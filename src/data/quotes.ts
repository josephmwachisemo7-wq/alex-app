import type {QuoteBackground, QuoteItem} from '../types';

export const QUOTE_BACKGROUNDS: QuoteBackground[] = [
  {
    id: 'morning-mist',
    label: 'Morning Mist',
    src: '/src/assets/images/quote_bg_morning_mist_1798552436001.jpg',
    alt: 'Calm misty lake surrounded by soft pine silhouettes at dawn',
    fallbackGradient: 'from-[#283B37] via-[#3E5852] to-[#1D2B28]',
  },
  {
    id: 'coastal-horizon',
    label: 'Coastal Horizon',
    src: '/src/assets/images/quote_bg_coastal_horizon_1798552438769.jpg',
    alt: 'Quiet overcast ocean shoreline with soft ripples at dusk',
    fallbackGradient: 'from-[#2A3B47] via-[#455A67] to-[#1F2C35]',
  },
  {
    id: 'window-light',
    label: 'Window Light',
    src: '/src/assets/images/quote_bg_window_light_1798552436337.jpg',
    alt: 'Soft afternoon sunlight and eucalyptus shadows on a pale plaster wall',
    fallbackGradient: 'from-[#444A45] via-[#666E67] to-[#2E332F]',
  },
  {
    id: 'mountain-ridge',
    label: 'Mountain Ridge',
    src: '/src/assets/images/quote_bg_mountain_ridge_1798552437595.jpg',
    alt: 'Layered distant mountain ridges fading into cool evening haze',
    fallbackGradient: 'from-[#273842] via-[#3C565E] to-[#1A262D]',
  },
];

export const FALLBACK_QUOTE: QuoteItem = {
  id: 'fallback-honesty',
  text: 'A simple, honest sentence spoken calmly is stronger than any rehearsed line.',
  author: null,
  source: 'fallback',
  category: 'presence',
};

export const BUNDLED_QUOTES: QuoteItem[] = [
  {
    id: 'q-01',
    text: 'Attention is the rarest and purest form of generosity.',
    author: 'Simone Weil',
    source: 'bundled',
    category: 'listening',
  },
  {
    id: 'q-02',
    text: 'Most people do not listen with the intent to understand; they listen with the intent to reply.',
    author: 'Stephen R. Covey',
    source: 'bundled',
    category: 'listening',
  },
  {
    id: 'q-03',
    text: 'Clear is kind. Unclear is unkind.',
    author: 'Brené Brown',
    source: 'bundled',
    category: 'courage',
  },
  {
    id: 'q-04',
    text: 'Be curious, not judgmental.',
    author: 'Walt Whitman (commonly attributed)',
    source: 'bundled',
    category: 'presence',
  },
  {
    id: 'q-05',
    text: 'Kindness in words creates confidence. Kindness in thinking creates profoundness.',
    author: 'Lao Tzu',
    source: 'bundled',
    category: 'kindness',
  },
  {
    id: 'q-06',
    text: 'You do not have to be the loudest person in the room to make someone feel genuinely seen.',
    author: null,
    source: 'bundled',
    category: 'presence',
  },
  {
    id: 'q-07',
    text: 'A good conversation is a collaboration, not a performance.',
    author: null,
    source: 'bundled',
    category: 'listening',
  },
  {
    id: 'q-08',
    text: 'Respecting a “no” without defensiveness builds more trust than any clever comeback.',
    author: null,
    source: 'bundled',
    category: 'courage',
  },
  {
    id: 'q-09',
    text: 'Specific appreciation lands softly because it proves you were really paying attention.',
    author: null,
    source: 'bundled',
    category: 'kindness',
  },
  {
    id: 'q-10',
    text: 'The courage to be ordinary and sincere is where real warmth begins.',
    author: null,
    source: 'bundled',
    category: 'courage',
  },
  {
    id: 'q-11',
    text: 'When you stop trying to impress someone, you finally have room to actually meet them.',
    author: null,
    source: 'bundled',
    category: 'presence',
  },
  {
    id: 'q-12',
    text: 'People may forget the exact words you used, but they rarely forget how calm and respected they felt around you.',
    author: null,
    source: 'bundled',
    category: 'kindness',
  },
  {
    id: 'q-13',
    text: 'Pause before replying. Warmth rarely requires rushing.',
    author: null,
    source: 'bundled',
    category: 'presence',
  },
  {
    id: 'q-14',
    text: 'Curiosity keeps a conversation open; assumptions quietly close it.',
    author: null,
    source: 'bundled',
    category: 'listening',
  },
];

/**
 * Deterministic daily quote selector.
 * Uses the local calendar date so the same saved quote displays all day,
 * rotating cleanly through saved quotes offline without claiming new remote content exists.
 */
export function selectDailyQuote(quotes: QuoteItem[], date: Date = new Date()): QuoteItem {
  const safeQuotes = quotes.length > 0 ? quotes : BUNDLED_QUOTES;
  if (safeQuotes.length === 0) return FALLBACK_QUOTE;

  const year = date.getFullYear();
  const startOfYear = new Date(year, 0, 0);
  const diffMs = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const index = Math.abs(dayOfYear) % safeQuotes.length;
  return safeQuotes[index] ?? FALLBACK_QUOTE;
}
