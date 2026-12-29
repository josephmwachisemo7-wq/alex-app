import {Check, Copy, Save, Trash2} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {PRACTICE_MODES, PRACTICE_SCENARIOS, TONE_OPTIONS} from '../data/practiceScenarios';
import {useOnDeviceModelStatus} from '../lib/hooks';
import type {PracticeDraft, PracticeModeId, ToneId} from '../types';

interface PracticeViewProps {
  initialMode?: PracticeModeId;
  defaultTone: ToneId;
  drafts: PracticeDraft[];
  onSaveDraft: (draft: Omit<PracticeDraft, 'id' | 'updatedAt'>) => void;
  onDeleteDraft: (id: string) => void;
}

export function PracticeView({
  initialMode = 'starting',
  defaultTone,
  drafts,
  onSaveDraft,
  onDeleteDraft,
}: PracticeViewProps) {
  const [selectedMode, setSelectedMode] = useState<PracticeModeId>(initialMode);
  const [selectedTone, setSelectedTone] = useState<ToneId>(defaultTone);
  const [customMessage, setCustomMessage] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [selectedFollowUpId, setSelectedFollowUpId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [draftFeedback, setDraftFeedback] = useState<string | null>(null);

  const modelStatus = useOnDeviceModelStatus();

  useEffect(() => {
    setSelectedMode(initialMode);
  }, [initialMode]);

  const scenario = useMemo(
    () => PRACTICE_SCENARIOS.find((s) => s.mode === selectedMode) ?? PRACTICE_SCENARIOS[0],
    [selectedMode]
  );

  const activeVariant = scenario.variants[selectedTone];

  // Reset personalization draft text whenever mode or tone changes
  useEffect(() => {
    setCustomMessage(activeVariant.template);
    setSelectedFollowUpId(null);
    setDraftFeedback(null);
  }, [scenario.id, activeVariant.template]);

  const activeFollowUp = scenario.practiceFollowUps.find((f) => f.id === selectedFollowUpId) ?? null;

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setDraftFeedback('Could not copy automatically. Select the text and copy manually.');
    }
  };

  const handleSaveDraft = () => {
    const trimmed = customMessage.trim();
    if (!trimmed) {
      setDraftFeedback('Write or personalize a message before saving a draft.');
      return;
    }
    onSaveDraft({
      scenarioId: scenario.id,
      mode: selectedMode,
      tone: selectedTone,
      text: trimmed,
      note: customNote.trim(),
    });
    setCustomNote('');
    setDraftFeedback('Saved locally on this device.');
    window.setTimeout(() => setDraftFeedback(null), 2400);
  };

  return (
    <div className="space-y-8">
      {/* Honest header */}
      <header className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1E2421] dark:text-[#EEF1EE]">
          Conversation practice
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A645F] dark:text-[#A5B0AA]">
          Offline guidance, tone examples, and practice scenarios. Alex never sends messages automatically—everything you write stays on this device unless you copy it yourself.
        </p>
        <p className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
          Mode: <strong className="font-medium text-[#1E2421] dark:text-[#EEF1EE]">Offline guidance and templates</strong>
          <span aria-hidden="true"> · </span>
          <span>
            {modelStatus.state === 'checking'
              ? 'Checking browser model support…'
              : modelStatus.state === 'available'
                ? 'On-device browser model detected (not active by default)'
                : 'No bundled AI model active'}
          </span>
        </p>
      </header>

      {/* Practice Mode Selector */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Practice modes">
        {PRACTICE_MODES.map((mode) => {
          const active = mode.id === selectedMode;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedMode(mode.id)}
              className={`min-h-[44px] rounded-xl px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#2C5246] text-white dark:bg-[#84B2A2] dark:text-[#121614]'
                  : 'border border-[#DDE2DC] bg-white text-[#3F4944] hover:bg-[#EEF0EC] dark:border-[#2B332F] dark:bg-[#191F1C] dark:text-[#CBD3CE] dark:hover:bg-[#232B27]'
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#DDE2DC] bg-white p-6 space-y-6 dark:border-[#2B332F] dark:bg-[#191F1C]">
            <div>
              <p className="text-xs font-medium text-[#5A645F] dark:text-[#A5B0AA]">
                Scenario
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
                {scenario.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                {scenario.context}
              </p>
              {scenario.theirMessage && (
                <div className="mt-4 rounded-xl bg-[#F2F4F1] px-4 py-3 text-sm text-[#1E2421] dark:bg-[#212925] dark:text-[#EEF1EE]">
                  <span className="block text-xs font-medium text-[#5A645F] dark:text-[#A5B0AA]">
                    Example message received
                  </span>
                  <p className="mt-1">“{scenario.theirMessage}”</p>
                </div>
              )}
            </div>

            {/* Tone Selector */}
            <div className="space-y-2.5 border-t border-[#E6EBE5] pt-5 dark:border-[#2B332F]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]">
                  Choose a tone
                </span>
                <span className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                  {TONE_OPTIONS.find((t) => t.id === selectedTone)?.summary}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Message tone">
                {TONE_OPTIONS.map((tone) => {
                  const active = tone.id === selectedTone;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedTone(tone.id)}
                      className={`min-h-[44px] rounded-xl px-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#E8F0EC] text-[#1E3B31] ring-1 ring-[#2C5246] dark:bg-[#243730] dark:text-[#D5E8E1] dark:ring-[#84B2A2]'
                          : 'bg-[#F2F4F1] text-[#46504B] hover:bg-[#E7EBE5] dark:bg-[#212925] dark:text-[#B9C3BD] dark:hover:bg-[#2A342F]'
                      }`}
                    >
                      {tone.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editable Personalization Area */}
            <div className="space-y-3 border-t border-[#E6EBE5] pt-5 dark:border-[#2B332F]">
              <label
                htmlFor="practice-message-input"
                className="block text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]"
              >
                Personalize in your own voice
              </label>
              <textarea
                id="practice-message-input"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                rows={4}
                maxLength={800}
                className="w-full resize-y rounded-xl border border-[#D4DAD4] bg-[#F7F8F6] px-4 py-3 text-sm leading-relaxed text-[#1E2421] focus:border-[#2C5246] focus:outline-none dark:border-[#343E39] dark:bg-[#121614] dark:text-[#EEF1EE] dark:focus:border-[#84B2A2]"
              />
              <p className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                {scenario.placeholderNote}
              </p>

              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                maxLength={140}
                aria-label="Optional context note for this draft"
                placeholder="Optional local note (e.g., “Wait until after Friday’s talk”)"
                className="w-full min-h-[44px] rounded-xl border border-[#D4DAD4] bg-[#F7F8F6] px-3.5 text-sm text-[#1E2421] placeholder:text-[#76807B] focus:border-[#2C5246] focus:outline-none dark:border-[#343E39] dark:bg-[#121614] dark:text-[#EEF1EE] dark:placeholder:text-[#6E7A74]"
              />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => void handleCopy(customMessage, 'current-draft')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2C5246] px-4 text-sm font-medium text-white transition-colors hover:bg-[#224137] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#84B2A2] dark:text-[#121614] dark:hover:bg-[#9AC4B5]"
                >
                  {copiedId === 'current-draft' ? (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{copiedId === 'current-draft' ? 'Copied' : 'Copy text'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#CBD3CC] bg-white px-4 text-sm font-medium text-[#1E2421] transition-colors hover:bg-[#EEF0EC] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#343E39] dark:bg-[#1B221E] dark:text-[#EEF1EE] dark:hover:bg-[#252E29]"
                >
                  <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Save draft</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomMessage(activeVariant.template)}
                  className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[#5A645F] hover:text-[#1E2421] whitespace-nowrap shrink-0 cursor-pointer dark:text-[#A5B0AA] dark:hover:text-[#EEF1EE]"
                >
                  Reset template
                </button>
              </div>

              {draftFeedback && (
                <p role="status" className="text-xs font-medium text-[#2C5246] dark:text-[#84B2A2]">
                  {draftFeedback}
                </p>
              )}
            </div>
          </div>

          {/* Why This Works & Respectful Follow-up Practice */}
          <div className="rounded-2xl border border-[#DDE2DC] bg-white p-6 space-y-5 dark:border-[#2B332F] dark:bg-[#191F1C]">
            <div>
              <h3 className="text-base font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                Why this approach works
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                {activeVariant.whyItWorks}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5A645F] dark:text-[#A5B0AA]">
                Keep in mind: {activeVariant.gentleNote}
              </p>
            </div>

            <div className="border-t border-[#E6EBE5] pt-5 space-y-3 dark:border-[#2B332F]">
              <h3 className="text-base font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                Practice a possible reply
              </h3>
              <div className="flex flex-wrap gap-2">
                {scenario.practiceFollowUps.map((fu) => {
                  const selected = fu.id === selectedFollowUpId;
                  return (
                    <button
                      key={fu.id}
                      type="button"
                      onClick={() => setSelectedFollowUpId(selected ? null : fu.id)}
                      className={`min-h-[44px] rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-[#2C5246] text-white dark:bg-[#84B2A2] dark:text-[#121614]'
                          : 'bg-[#F2F4F1] text-[#3F4944] hover:bg-[#E7EBE5] dark:bg-[#212925] dark:text-[#CBD3CE] dark:hover:bg-[#2A342F]'
                      }`}
                    >
                      {fu.label}
                    </button>
                  );
                })}
              </div>

              {activeFollowUp ? (
                <div className="mt-3 space-y-3 rounded-xl bg-[#F7F8F6] p-4 dark:bg-[#121614]">
                  <p className="text-sm text-[#1E2421] dark:text-[#EEF1EE]">
                    <span className="font-medium text-[#5A645F] dark:text-[#A5B0AA]">
                      Possible reply:{' '}
                    </span>
                    “{activeFollowUp.theirReply}”
                  </p>
                  <p className="text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                    {activeFollowUp.coachNote}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]">
                      “{activeFollowUp.suggestedReply}”
                    </p>
                    <button
                      type="button"
                      onClick={() => void handleCopy(activeFollowUp.suggestedReply, activeFollowUp.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#2C5246] hover:underline whitespace-nowrap shrink-0 cursor-pointer dark:text-[#84B2A2]"
                    >
                      {copiedId === activeFollowUp.id ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedId === activeFollowUp.id ? 'Copied' : 'Copy reply'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                  Select an outcome above to rehearse both enthusiastic replies and polite boundaries.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Saved Drafts Sidebar */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-medium text-[#1E2421] dark:text-[#EEF1EE]">
              Saved drafts
            </h2>
            <span className="text-xs text-[#5A645F] tabular-nums dark:text-[#A5B0AA]">
              {drafts.length} stored locally
            </span>
          </div>

          {drafts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD3CC] p-6 text-center dark:border-[#343E39]">
              <p className="text-sm font-medium text-[#1E2421] dark:text-[#EEF1EE]">
                No saved drafts yet
              </p>
              <p className="mt-1 text-sm text-[#5A645F] dark:text-[#A5B0AA]">
                Personalize a message on the left and save it here to revisit before sending it yourself.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#DDE2DC] rounded-2xl border border-[#DDE2DC] bg-white dark:divide-[#2B332F] dark:border-[#2B332F] dark:bg-[#191F1C]">
              {drafts.map((draft) => {
                const modeLabel =
                  PRACTICE_MODES.find((m) => m.id === draft.mode)?.label ?? draft.mode;
                const dateLabel = new Intl.DateTimeFormat(undefined, {
                  month: 'short',
                  day: 'numeric',
                }).format(new Date(draft.updatedAt));

                return (
                  <article key={draft.id} className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                      <span className="truncate">
                        {modeLabel} · {draft.tone} · {dateLabel}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleCopy(draft.text, draft.id)}
                          aria-label="Copy saved draft"
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#5A645F] hover:bg-[#EEF0EC] hover:text-[#1E2421] cursor-pointer dark:text-[#A5B0AA] dark:hover:bg-[#252E29] dark:hover:text-[#EEF1EE]"
                        >
                          {copiedId === draft.id ? (
                            <Check className="h-4 w-4 text-[#2C5246] dark:text-[#84B2A2]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDraft(draft.id)}
                          aria-label="Delete saved draft"
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#5A645F] hover:bg-[#F7ECEB] hover:text-[#9E3E37] cursor-pointer dark:text-[#A5B0AA] dark:hover:bg-[#2D201F] dark:hover:text-[#E59892]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#1E2421] dark:text-[#EEF1EE]">
                      “{draft.text}”
                    </p>
                    {draft.note && (
                      <p className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                        Note: {draft.note}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
