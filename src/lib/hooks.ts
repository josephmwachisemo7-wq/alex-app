import {useEffect, useState} from 'react';

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const {outcome} = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

export type OnDeviceModelState = 'checking' | 'available' | 'downloadable' | 'unavailable';

/**
 * Checks honestly whether the browser exposes an experimental on-device language model
 * (e.g. Chromium Prompt API / LanguageModel). Never claims AI is active unless detected.
 */
export function useOnDeviceModelStatus(): {state: OnDeviceModelState; detail: string} {
  const [status, setStatus] = useState<{state: OnDeviceModelState; detail: string}>({
    state: 'checking',
    detail: 'Checking browser support for an on-device language model…',
  });

  useEffect(() => {
    let cancelled = false;

    async function check() {
      try {
        const win = window as unknown as {
          LanguageModel?: {availability?: () => Promise<string>};
          ai?: {languageModel?: {capabilities?: () => Promise<{available?: string}>}};
        };

        if (win.LanguageModel?.availability) {
          const result = await win.LanguageModel.availability();
          if (cancelled) return;
          if (result === 'available') {
            setStatus({
              state: 'available',
              detail: 'Browser reports an on-device model is available. Alex currently uses curated offline templates so outputs stay predictable and private.',
            });
            return;
          }
          if (result === 'downloadable' || result === 'after-download') {
            setStatus({
              state: 'downloadable',
              detail: 'This browser supports a downloadable on-device model, though it is not bundled with Alex.',
            });
            return;
          }
        } else if (win.ai?.languageModel?.capabilities) {
          const caps = await win.ai.languageModel.capabilities();
          if (cancelled) return;
          if (caps?.available === 'readily') {
            setStatus({
              state: 'available',
              detail: 'Experimental browser model detected. Alex currently defaults to offline guidance and templates.',
            });
            return;
          }
        }

        if (!cancelled) {
          setStatus({
            state: 'unavailable',
            detail: 'No bundled or browser on-device language model detected. Using clearly labeled offline guidance, templates, and practice scenarios.',
          });
        }
      } catch {
        if (!cancelled) {
          setStatus({
            state: 'unavailable',
            detail: 'Could not query on-device model support. Using offline guidance and templates.',
          });
        }
      }
    }

    check();
    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}
