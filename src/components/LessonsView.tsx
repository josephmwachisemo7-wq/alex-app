import {ArrowLeft, Check, ChevronRight} from 'lucide-react';
import {useState} from 'react';
import {LESSONS} from '../data/lessons';

interface LessonsViewProps {
  completedLessonIds: string[];
  onToggleComplete: (lessonId: string) => void;
}

export function LessonsView({completedLessonIds, onToggleComplete}: LessonsViewProps) {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS[0].id);
  const [showMobileDetail, setShowMobileDetail] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const activeLesson = LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0];
  const isCompleted = completedLessonIds.includes(activeLesson.id);
  const selectedRolePlayOption =
    activeLesson.rolePlay.options.find((opt) => opt.id === selectedOptionId) ?? null;

  const handleSelectLesson = (id: string) => {
    setSelectedLessonId(id);
    setSelectedOptionId(null);
    setShowMobileDetail(true);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1E2421] dark:text-[#EEF1EE]">
          Conversation lessons
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A645F] dark:text-[#A5B0AA]">
          Short, practical guides and low-pressure role-play designed to help you speak in your own voice. No tricks, no “guaranteed success” scripts.
        </p>
        <p className="text-xs text-[#5A645F] tabular-nums dark:text-[#A5B0AA]">
          {completedLessonIds.length} of {LESSONS.length} completed · Saved on this device
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Lesson List */}
        <nav
          aria-label="Lesson list"
          className={`lg:col-span-4 space-y-2 ${showMobileDetail ? 'hidden lg:block' : 'block'}`}
        >
          <div className="divide-y divide-[#DDE2DC] rounded-2xl border border-[#DDE2DC] bg-white dark:divide-[#2B332F] dark:border-[#2B332F] dark:bg-[#191F1C]">
            {LESSONS.map((lesson) => {
              const active = lesson.id === activeLesson.id;
              const done = completedLessonIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  aria-current={active ? 'true' : undefined}
                  className={`flex w-full min-h-[72px] items-center justify-between gap-3 px-5 py-4 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl cursor-pointer ${
                    active
                      ? 'bg-[#E8F0EC] text-[#1E3B31] dark:bg-[#243730] dark:text-[#E2F0EB]'
                      : 'hover:bg-[#F2F4F1] text-[#1E2421] dark:text-[#EEF1EE] dark:hover:bg-[#212925]'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs font-medium text-[#5A645F] tabular-nums dark:text-[#A5B0AA]">
                      {lesson.number} · {lesson.duration}
                      {done ? ' · Done' : ''}
                    </p>
                    <p className="text-sm font-semibold leading-snug">{lesson.title}</p>
                  </div>
                  {done ? (
                    <Check
                      className="h-4 w-4 shrink-0 text-[#2C5246] dark:text-[#84B2A2]"
                      aria-label="Completed"
                    />
                  ) : (
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[#5A645F] lg:hidden dark:text-[#A5B0AA]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Lesson Content */}
        <article
          className={`lg:col-span-8 space-y-6 ${showMobileDetail ? 'block' : 'hidden lg:block'}`}
        >
          <button
            type="button"
            onClick={() => setShowMobileDetail(false)}
            className="lg:hidden inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2C5246] cursor-pointer dark:text-[#84B2A2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all lessons</span>
          </button>

          <div className="rounded-2xl border border-[#DDE2DC] bg-white p-6 sm:p-8 space-y-7 dark:border-[#2B332F] dark:bg-[#191F1C]">
            <header className="space-y-3 border-b border-[#E6EBE5] pb-5 dark:border-[#2B332F]">
              <p className="text-xs font-medium text-[#5A645F] tabular-nums dark:text-[#A5B0AA]">
                Lesson {activeLesson.number} · {activeLesson.duration}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium leading-tight text-[#1E2421] dark:text-[#EEF1EE]">
                {activeLesson.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                {activeLesson.summary}
              </p>
            </header>

            {/* Key Takeaways */}
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                Key principles
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                {activeLesson.keyTakeaways.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2C5246] dark:bg-[#84B2A2]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-[#5A645F] pt-1 dark:text-[#A5B0AA]">
                {activeLesson.avoidClaimNote}
              </p>
            </section>

            {/* Example Dialogue Comparison */}
            <section className="space-y-4 border-t border-[#E6EBE5] pt-6 dark:border-[#2B332F]">
              <h3 className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                Example conversation
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F5F3] p-4 space-y-2.5 dark:bg-[#121614]">
                  <p className="text-xs font-medium text-[#5A645F] dark:text-[#A5B0AA]">
                    Instead of this
                  </p>
                  {activeLesson.dialogueComparison.instead.map((turn, idx) => (
                    <p key={idx} className="text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                      <strong className="font-medium text-[#1E2421] dark:text-[#EEF1EE]">
                        {turn.speaker === 'them' ? 'Them: ' : 'You: '}
                      </strong>
                      “{turn.text}”
                    </p>
                  ))}
                </div>

                <div className="rounded-xl bg-[#EBF2EE] p-4 space-y-2.5 dark:bg-[#1F2D27]">
                  <p className="text-xs font-medium text-[#2C5246] dark:text-[#84B2A2]">
                    Try something like this
                  </p>
                  {activeLesson.dialogueComparison.tryThis.map((turn, idx) => (
                    <p key={idx} className="text-sm leading-relaxed text-[#1E2421] dark:text-[#EEF1EE]">
                      <strong className="font-medium">
                        {turn.speaker === 'them' ? 'Them: ' : 'You: '}
                      </strong>
                      “{turn.text}”
                    </p>
                  ))}
                </div>
              </div>
              <p className="text-sm text-[#5A645F] dark:text-[#A5B0AA]">
                {activeLesson.dialogueComparison.explanation}
              </p>
            </section>

            {/* Interactive Role-Play */}
            <section className="space-y-4 border-t border-[#E6EBE5] pt-6 dark:border-[#2B332F]">
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF1EE]">
                  Interactive role-play
                </h3>
                <p className="text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                  {activeLesson.rolePlay.prompt}
                </p>
              </div>

              <div className="rounded-xl bg-[#F2F4F1] px-4 py-3 text-sm text-[#1E2421] dark:bg-[#212925] dark:text-[#EEF1EE]">
                <span className="block text-xs font-medium text-[#5A645F] dark:text-[#A5B0AA]">
                  They say
                </span>
                <p className="mt-1">“{activeLesson.rolePlay.theirLine}”</p>
              </div>

              <div className="space-y-2.5" role="group" aria-label="Choose a response">
                {activeLesson.rolePlay.options.map((opt) => {
                  const selected = opt.id === selectedOptionId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      aria-pressed={selected}
                      className={`w-full rounded-xl p-4 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#E8F0EC] ring-1 ring-[#2C5246] dark:bg-[#243730] dark:ring-[#84B2A2]'
                          : 'bg-[#F7F8F6] hover:bg-[#EEF0EC] dark:bg-[#121614] dark:hover:bg-[#1E2622]'
                      }`}
                    >
                      <span className="block text-xs font-medium text-[#5A645F] dark:text-[#A5B0AA]">
                        {opt.label}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-[#1E2421] dark:text-[#EEF1EE]">
                        “{opt.message}”
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedRolePlayOption && (
                <div
                  role="status"
                  className="rounded-xl bg-[#F7F8F6] p-4 space-y-2 border border-[#DDE2DC] dark:bg-[#121614] dark:border-[#2B332F]"
                >
                  <p className="text-sm text-[#1E2421] dark:text-[#EEF1EE]">
                    <strong className="font-medium">Their reply: </strong>“
                    {selectedRolePlayOption.theirReply}”
                  </p>
                  <p className="text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                    {selectedRolePlayOption.feedback}
                  </p>
                </div>
              )}
            </section>

            {/* Completion Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6EBE5] pt-5 dark:border-[#2B332F]">
              <p className="text-xs text-[#5A645F] dark:text-[#A5B0AA]">
                Progress stays on this device.
              </p>
              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompleted
                    ? 'border border-[#2C5246] bg-[#E8F0EC] text-[#1E3B31] dark:border-[#84B2A2] dark:bg-[#243730] dark:text-[#D5E8E1]'
                    : 'bg-[#2C5246] text-white hover:bg-[#224137] dark:bg-[#84B2A2] dark:text-[#121614] dark:hover:bg-[#9AC4B5]'
                }`}
              >
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isCompleted ? 'Completed' : 'Mark lesson complete'}</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
