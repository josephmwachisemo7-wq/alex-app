import {Download, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../lib/hooks';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({compact = false}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#2C5246] text-white font-medium transition-colors hover:bg-[#224137] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#84B2A2] dark:text-[#121614] dark:hover:bg-[#9AC4B5] ${
          compact ? 'min-h-[40px] px-3.5 text-xs' : 'min-h-[44px] px-4 text-sm'
        }`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Install app</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD3CC] bg-white text-[#1E2421] font-medium transition-colors hover:bg-[#EEF0EC] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#343E39] dark:bg-[#1B221E] dark:text-[#EEF1EE] dark:hover:bg-[#252E29] ${
            compact ? 'min-h-[40px] px-3 text-xs' : 'min-h-[44px] px-4 text-sm'
          }`}
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Install</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl dark:bg-[#1B221E] border border-[#DDE2DC] dark:border-[#343E39]">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="font-display text-xl font-medium text-[#1E2421] dark:text-[#EEF1EE]"
                >
                  Add Alex to your Home Screen
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation guide"
                  className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-[#5A645F] hover:bg-[#EEF0EC] dark:text-[#A5B0AA] dark:hover:bg-[#252E29]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#46504B] dark:text-[#C4CDC8]">
                <li>1. Tap the <strong>Share</strong> button in Safari’s toolbar.</li>
                <li>2. Scroll down and select <strong>Add to Home Screen</strong>.</li>
                <li>3. Tap <strong>Add</strong> so Alex opens fullscreen and works offline.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-xl bg-[#2C5246] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#224137] dark:bg-[#84B2A2] dark:text-[#121614]"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
