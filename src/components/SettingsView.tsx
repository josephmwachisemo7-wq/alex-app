import {RefreshCw, Trash2} from 'lucide-react';
import {useMemo, useState} from 'react';
import {TONE_OPTIONS} from '../data/practiceScenarios';
import {useOnDeviceModelStatus} from '../lib/hooks';
import {estimateStorageBytes} from '../lib/storage';
import type {QuoteSyncState, ThemePreference, ToneId, UserPreferences} from '../types';
import {PWAInstallButton} from './PWAInstallButton';

interface SettingsViewProps {
  preferences: UserPreferences;
  quoteCount: number;
  draftCount: number;
  savedQuoteCount: number;
  savedComplimentCount: number;
  completedLessonCount: number;
  quoteSync: QuoteSyncState;
  isOnline: boolean;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onCheckQuoteUpdates: () => void;
  onClearAllData: () => void;
}

export function SettingsView({
  preferences,
  quoteCount,
  draftCount,
  savedQuoteCount,
  savedComplimentCount,
  completedLessonCount,
  quoteSync,
  isOnline,
  onUpdatePreferences,
  onCheckQuoteUpdates,
  onClearAllData,
}: SettingsViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);
  const modelStatus = useOnDeviceModelStatus();

  const storageSizeLabel = useMemo(() => {
    const bytes = estimateStorageBytes();
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }, [quoteCount, draftCount, savedQuoteCount, savedComplimentCount, completedLessonCount, preferences]);

  const handleConfirmClear = () => {
    onClearAllData();
    setConfirmClear(false);
    setClearedNotice(true);
    window.setTimeout(() => setClearedNotice(false), 3000);
  };

  return (
    <div className="max-w-3xl space-y-10">
      <header className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1E2421] dark:text-[#EEF1EE]">
          Settings & privacy
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#5A645F] dark:text-[#A5B0AA]">
          Control your appearance, defaults, and local data. Everything essential in Alex runs offline on this device.
        </p>
      </header>

      {/* Appearance & Defaults */}
      <section className="space-y-5 border-t border-[#DDE2DC] pt-6 dark:border-[#2B332F]">
        <h2 className="font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
          Preferences
        </h2>

        <div className="space-y-2">
          <p className="text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]">Appearance</p>
          <div className="inline-flex rounded-xl bg-[#EEF0EC] p-1 gap-1 dark:bg-[#212925]" role="group" aria-label="Color theme">
            {(['system', 'light', 'dark'] as ThemePreference[]).map((option) => {
              const active = preferences.theme === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdatePreferences({theme: option})}
                  className={`min-h-[40px] rounded-lg px-4 text-sm font-medium capitalize transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E2421] shadow-sm dark:bg-[#121614] dark:text-[#EEF1EE]'
                      : 'text-[#5A645F] hover:text-[#1E2421] dark:text-[#A5B0AA] dark:hover:text-[#EEF1EE]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]">Default practice tone</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Default practice tone">
            {TONE_OPTIONS.map((tone) => {
              const active = preferences.defaultTone === tone.id;
              return (
                <button
                  key={tone.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdatePreferences({defaultTone: tone.id as ToneId})}
                  className={`min-h-[44px] rounded-xl px-4 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E8F0EC] text-[#1E3B31] ring-1 ring-[#2C5246] dark:bg-[#243730] dark:text-[#D5E8E1] dark:ring-[#84B2A2]'
                      : 'bg-[#EEF0EC] text-[#46504B] hover:bg-[#E2E6E0] dark:bg-[#212925] dark:text-[#B9C3BD] dark:hover:bg-[#2A342F]'
                  }`}
                >
                  {tone.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2">
          <div>
            <p className="text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]">
              Reduce motion
            </p>
            <p className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
              Also honors your device’s system reduced-motion setting automatically.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.reduceMotion}
            onClick={() => onUpdatePreferences({reduceMotion: !preferences.reduceMotion})}
            className={`relative inline-flex h-[32px] w-[54px] shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              preferences.reduceMotion
                ? 'bg-[#2C5246] dark:bg-[#84B2A2]'
                : 'bg-[#CBD3CC] dark:bg-[#3A453F]'
            }`}
          >
            <span className="sr-only">Toggle reduced motion</span>
            <span
              aria-hidden="true"
              className={`inline-block h-[24px] w-[24px] transform rounded-full bg-white shadow transition-transform dark:bg-[#121614] ${
                preferences.reduceMotion ? 'translate-x-[26px]' : 'translate-x-[4px]'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Capabilities & Honesty */}
      <section className="space-y-4 border-t border-[#DDE2DC] pt-6 dark:border-[#2B332F]">
        <h2 className="font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
          What is active on this device
        </h2>

        <dl className="divide-y divide-[#E6EBE5] rounded-2xl border border-[#DDE2DC] bg-white dark:divide-[#2B332F] dark:border-[#2B332F] dark:bg-[#191F1C]">
          <div className="p-4 sm:p-5 space-y-1">
            <dt className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
              Coaching engine
            </dt>
            <dd className="text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
              {modelStatus.detail}
            </dd>
          </div>

          <div className="p-4 sm:p-5 space-y-2">
            <dt className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
              Firebase quote sync & accounts
            </dt>
            <dd className="text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
              <strong>Not configured.</strong> Firebase setup was declined, so authentication and cloud sync are not active. Alex uses its bundled local quote library ({quoteCount} quotes cached offline).
            </dd>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCheckQuoteUpdates}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#F2F4F1] px-3.5 text-xs font-medium text-[#1E2421] hover:bg-[#E4E9E2] cursor-pointer dark:bg-[#222A26] dark:text-[#EEF1EE] dark:hover:bg-[#2C3631]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Check quote updates</span>
              </button>
              <span className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                {isOnline ? quoteSync.message : 'Offline · Using saved local quotes'}
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <dt className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                Offline installation
              </dt>
              <dd className="text-sm text-[#46504B] dark:text-[#C4CDC8]">
                Install Alex as a standalone app so lessons, compliments, and quote backgrounds remain cached offline.
              </dd>
            </div>
            <PWAInstallButton compact />
          </div>
        </dl>
      </section>

      {/* Privacy & Data */}
      <section className="space-y-4 border-t border-[#DDE2DC] pt-6 dark:border-[#2B332F]">
        <h2 className="font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
          Privacy & local data
        </h2>

        <div className="space-y-3 text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
          <p>
            <strong>Stored on this device only:</strong> Practice drafts ({draftCount}), personal notes, saved quotes ({savedQuoteCount}), saved compliments ({savedComplimentCount}), completed lessons ({completedLessonCount}), theme preferences, and the cached quote list ({storageSizeLabel} total).
          </p>
          <p>
            <strong>Synced through Firebase:</strong> Nothing is transmitted. If you later configure Firebase yourself, only optional public quotes and explicit user preferences should be synced—never practice conversation text or personal notes without separate, explicit opt-in consent.
          </p>
        </div>

        <div className="pt-2">
          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DFC2BF] bg-[#FAF3F2] px-4 text-sm font-medium text-[#8C332D] transition-colors hover:bg-[#F3E4E2] cursor-pointer dark:border-[#5C312D] dark:bg-[#291B1A] dark:text-[#EC9E98] dark:hover:bg-[#352321]"
            >
              <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Clear local data</span>
            </button>
          ) : (
            <div
              role="alertdialog"
              aria-labelledby="clear-data-heading"
              className="rounded-2xl border border-[#DFC2BF] bg-[#FAF3F2] p-5 space-y-4 dark:border-[#5C312D] dark:bg-[#291B1A]"
            >
              <div className="space-y-1">
                <h3 id="clear-data-heading" className="text-sm font-semibold text-[#6E2621] dark:text-[#F4B4AF]">
                  Delete all saved drafts, notes, and progress?
                </h3>
                <p className="text-sm text-[#7A3530] dark:text-[#E5A7A2]">
                  This resets Alex back to its bundled offline content and default settings on this browser. It cannot be undone.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="min-h-[44px] rounded-xl bg-[#9E3E37] px-4 text-sm font-medium text-white hover:bg-[#82322C] cursor-pointer"
                >
                  Yes, clear local data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[44px] rounded-xl border border-[#CBD3CC] bg-white px-4 text-sm font-medium text-[#1E2421] hover:bg-[#EEF0EC] cursor-pointer dark:border-[#3A453F] dark:bg-[#191F1C] dark:text-[#EEF1EE]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {clearedNotice && (
            <p role="status" className="mt-3 text-xs font-medium text-[#2C5246] dark:text-[#84B2A2]">
              All local data was cleared and defaults restored.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
