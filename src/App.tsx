import {WifiOff} from 'lucide-react';
import {useEffect, useState} from 'react';
import {ComplimentsView} from './components/ComplimentsView';
import {HomeView} from './components/HomeView';
import {LessonsView} from './components/LessonsView';
import {Navigation} from './components/Navigation';
import {PracticeView} from './components/PracticeView';
import {SettingsView} from './components/SettingsView';
import {useOnlineStatus} from './lib/hooks';
import {clearLocalStore, createDefaultStore, loadLocalStore, saveLocalStore} from './lib/storage';
import type {LocalStoreData, NavTab, PracticeDraft, PracticeModeId, UserPreferences} from './types';

export default function App() {
  const [store, setStore] = useState<LocalStoreData | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [practiceMode, setPracticeMode] = useState<PracticeModeId>('starting');
  const isOnline = useOnlineStatus();

  // Initial local load
  useEffect(() => {
    const {data, error} = loadLocalStore();
    setStore(data);
    if (error) setStorageError(error);
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    if (!store) return;
    const err = saveLocalStore(store);
    if (err) setStorageError(err);
  }, [store]);

  // Apply light/dark/system theme class on <html>
  useEffect(() => {
    if (!store) return;
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark =
        store.preferences.theme === 'dark' ||
        (store.preferences.theme === 'system' && mq.matches);
      root.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();
    mq.addEventListener('change', applyTheme);
    return () => mq.removeEventListener('change', applyTheme);
  }, [store?.preferences.theme]);

  const handleNavigate = (tab: NavTab, mode?: PracticeModeId) => {
    if (mode) setPracticeMode(mode);
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: store?.preferences.reduceMotion ? 'auto' : 'smooth'});
  };

  const handleUpdatePreferences = (patch: Partial<UserPreferences>) => {
    setStore((prev) =>
      prev ? {...prev, preferences: {...prev.preferences, ...patch}} : prev
    );
  };

  const handleToggleSaveQuote = (quoteId: string) => {
    setStore((prev) => {
      if (!prev) return prev;
      const exists = prev.savedQuoteIds.includes(quoteId);
      return {
        ...prev,
        savedQuoteIds: exists
          ? prev.savedQuoteIds.filter((id) => id !== quoteId)
          : [...prev.savedQuoteIds, quoteId],
      };
    });
  };

  const handleToggleSaveCompliment = (id: string) => {
    setStore((prev) => {
      if (!prev) return prev;
      const exists = prev.savedComplimentIds.includes(id);
      return {
        ...prev,
        savedComplimentIds: exists
          ? prev.savedComplimentIds.filter((item) => item !== id)
          : [...prev.savedComplimentIds, id],
      };
    });
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setStore((prev) => {
      if (!prev) return prev;
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleSaveDraft = (draft: Omit<PracticeDraft, 'id' | 'updatedAt'>) => {
    const newDraft: PracticeDraft = {
      ...draft,
      id: `draft-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    setStore((prev) =>
      prev ? {...prev, drafts: [newDraft, ...prev.drafts].slice(0, 50)} : prev
    );
  };

  const handleDeleteDraft = (id: string) => {
    setStore((prev) =>
      prev ? {...prev, drafts: prev.drafts.filter((d) => d.id !== id)} : prev
    );
  };

  const handleCheckQuoteUpdates = () => {
    const now = new Date().toISOString();
    setStore((prev) =>
      prev
        ? {
            ...prev,
            quoteSync: {
              lastAttemptAt: now,
              lastSuccessAt: prev.quoteSync.lastSuccessAt,
              status: 'local-only',
              message: isOnline
                ? 'Firebase quote sync is not configured in this build. Continuing with saved local quotes.'
                : 'You are offline. Continuing with saved local quotes.',
            },
          }
        : prev
    );
  };

  const handleClearAllData = () => {
    clearLocalStore();
    setStorageError(null);
    setStore(createDefaultStore());
  };

  if (!store) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F8F6] text-[#1E2421] dark:bg-[#121614] dark:text-[#EEF1EE]">
        <p className="text-sm font-medium text-[#5A645F] dark:text-[#A5B0AA]">
          Loading Alex…
        </p>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#F7F8F6] text-[#1E2421] dark:bg-[#121614] dark:text-[#EEF1EE] ${
        store.preferences.reduceMotion ? '[&_*]:transition-none [&_*]:animate-none' : ''
      }`}
    >
      <Navigation activeTab={activeTab} onSelectTab={(tab) => handleNavigate(tab)} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-28 md:py-10">
        {!isOnline && (
          <div
            role="status"
            className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#DFC9A6] bg-[#FAF3E6] px-4 py-3 text-sm text-[#6E4917] dark:border-[#5C4727] dark:bg-[#261F14] dark:text-[#E8C58E]"
          >
            <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              You are offline. Saved quotes, compliments, practice templates, and lessons remain available locally.
            </span>
          </div>
        )}

        {storageError && (
          <div
            role="alert"
            className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-[#DFC2BF] bg-[#FAF3F2] px-4 py-3 text-sm text-[#7D2E29] dark:border-[#5C312D] dark:bg-[#291B1A] dark:text-[#F0ABA6]"
          >
            <span>{storageError}</span>
            <button
              type="button"
              onClick={() => setStorageError(null)}
              className="text-xs font-semibold underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'home' && (
          <HomeView
            quotes={store.cachedQuotes}
            savedQuoteIds={store.savedQuoteIds}
            completedLessonIds={store.completedLessonIds}
            savedComplimentCount={store.savedComplimentIds.length}
            draftCount={store.drafts.length}
            selectedBackgroundId={store.preferences.quoteBackgroundId}
            personalNotes={store.personalNotes}
            isOnline={isOnline}
            onToggleSaveQuote={handleToggleSaveQuote}
            onChangeBackground={(bgId) => handleUpdatePreferences({quoteBackgroundId: bgId})}
            onUpdateNotes={(notes) =>
              setStore((prev) => (prev ? {...prev, personalNotes: notes} : prev))
            }
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            initialMode={practiceMode}
            defaultTone={store.preferences.defaultTone}
            drafts={store.drafts}
            onSaveDraft={handleSaveDraft}
            onDeleteDraft={handleDeleteDraft}
          />
        )}

        {activeTab === 'compliments' && (
          <ComplimentsView
            savedIds={store.savedComplimentIds}
            onToggleSave={handleToggleSaveCompliment}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsView
            completedLessonIds={store.completedLessonIds}
            onToggleComplete={handleToggleLessonComplete}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            preferences={store.preferences}
            quoteCount={store.cachedQuotes.length}
            draftCount={store.drafts.length}
            savedQuoteCount={store.savedQuoteIds.length}
            savedComplimentCount={store.savedComplimentIds.length}
            completedLessonCount={store.completedLessonIds.length}
            quoteSync={store.quoteSync}
            isOnline={isOnline}
            onUpdatePreferences={handleUpdatePreferences}
            onCheckQuoteUpdates={handleCheckQuoteUpdates}
            onClearAllData={handleClearAllData}
          />
        )}
      </main>
    </div>
  );
}
