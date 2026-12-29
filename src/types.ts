export type NavTab = 'home' | 'practice' | 'compliments' | 'lessons' | 'settings';

export type ToneId = 'warm' | 'playful' | 'direct' | 'calm';

export type PracticeModeId =
  | 'starting'
  | 'keeping'
  | 'asking-out'
  | 'replying'
  | 'awkward';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface QuoteBackground {
  id: string;
  label: string;
  src: string;
  alt: string;
  fallbackGradient: string;
}

export interface QuoteItem {
  id: string;
  text: string;
  author: string | null;
  source: 'bundled' | 'synced' | 'fallback';
  category: 'presence' | 'kindness' | 'courage' | 'listening';
}

export interface ToneVariant {
  tone: ToneId;
  template: string;
  whyItWorks: string;
  gentleNote: string;
}

export interface PracticeScenario {
  id: string;
  mode: PracticeModeId;
  title: string;
  context: string;
  theirMessage?: string;
  placeholderNote: string;
  variants: Record<ToneId, ToneVariant>;
  practiceFollowUps: {
    id: string;
    label: string;
    theirReply: string;
    coachNote: string;
    suggestedReply: string;
  }[];
}

export interface PracticeDraft {
  id: string;
  scenarioId: string;
  mode: PracticeModeId;
  tone: ToneId;
  text: string;
  note: string;
  updatedAt: string;
}

export type ComplimentCategory =
  | 'effort'
  | 'choices'
  | 'humor'
  | 'kindness'
  | 'curiosity'
  | 'presence';

export interface ComplimentIdea {
  id: string;
  category: ComplimentCategory;
  situation: string;
  example: string;
  whyItFeelsSincere: string;
  whenItFits: string;
  ifNotWelcomed: string;
}

export interface DialogueTurn {
  speaker: 'you' | 'them';
  text: string;
  note?: string;
}

export interface RolePlayOption {
  id: string;
  label: string;
  message: string;
  outcome: 'warm' | 'neutral' | 'boundary';
  theirReply: string;
  feedback: string;
}

export interface LessonItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  duration: string;
  keyTakeaways: string[];
  avoidClaimNote: string;
  dialogueComparison: {
    instead: DialogueTurn[];
    tryThis: DialogueTurn[];
    explanation: string;
  };
  rolePlay: {
    prompt: string;
    theirLine: string;
    options: RolePlayOption[];
  };
}

export interface UserPreferences {
  theme: ThemePreference;
  defaultTone: ToneId;
  quoteBackgroundId: string;
  reduceMotion: boolean;
  optionalSyncNoticeAck: boolean;
}

export interface QuoteSyncState {
  lastAttemptAt: string | null;
  lastSuccessAt: string | null;
  status: 'local-only' | 'error';
  message: string;
}

export interface LocalStoreData {
  preferences: UserPreferences;
  cachedQuotes: QuoteItem[];
  savedQuoteIds: string[];
  savedComplimentIds: string[];
  completedLessonIds: string[];
  drafts: PracticeDraft[];
  personalNotes: string;
  quoteSync: QuoteSyncState;
}
