export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable';

// Captured at module load so the prompt is not missed if the browser
// fires it before a component mounts.
let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;
const installPromptListeners = new Set<() => void>();

if (typeof window !== 'undefined') {
  const onBeforeInstallPrompt = (event: Event) => {
    event.preventDefault();
    deferredInstallPrompt = event as BeforeInstallPromptEvent;
    installPromptListeners.forEach((listener) => listener());
  };
  window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt as EventListener);
}

export function hasInstallPrompt(): boolean {
  return deferredInstallPrompt !== null;
}

export function subscribeInstallPrompt(listener: () => void): () => void {
  installPromptListeners.add(listener);
  return () => {
    installPromptListeners.delete(listener);
  };
}

export async function promptInstall(): Promise<InstallOutcome> {
  if (!deferredInstallPrompt) return 'unavailable';
  try {
    await deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    return outcome;
  } catch {
    // Prompt already shown or no longer eligible.
    return 'dismissed';
  } finally {
    deferredInstallPrompt = null;
  }
}

export function isInstalledPWA(): boolean {
  if (typeof window === 'undefined') return false;
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  const iosStandalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return standalone || iosStandalone;
}
