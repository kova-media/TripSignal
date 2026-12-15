'use client';

import { useEffect, useState } from 'react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const DISMISS_KEY = 'tripsignal-install-dismissed-at';
const DISMISS_MS = 30 * 24 * 60 * 60 * 1000;

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches
    || (window.navigator as unknown as { standalone?: boolean }).standalone === true;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent)
    || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
}

// Dismissible install banner. Android/desktop Chrome get the native
// install prompt; iOS Safari gets Share > Add to Home Screen steps
// (Apple offers no install prompt). Hidden once installed, and a
// dismissal is remembered for 30 days.
export default function InstallApp({ alwaysShow = false }: { alwaysShow?: boolean }) {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosSteps, setShowIosSteps] = useState(false);
  const [visible, setVisible] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (isStandalone()) { setInstalled(true); return; }
    const dismissedAt = Number(window.localStorage.getItem(DISMISS_KEY) ?? 0);
    const recentlyDismissed = Date.now() - dismissedAt < DISMISS_MS;
    if (isIos()) {
      setShowIosSteps(true);
      setVisible(alwaysShow || !recentlyDismissed);
    } else if (alwaysShow) {
      setVisible(true);
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
      if (alwaysShow || !recentlyDismissed) setVisible(true);
    };
    const onInstalled = () => { setInstalled(true); setVisible(false); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [alwaysShow]);

  if (installed) {
    return alwaysShow ? <p className="install-app-note">TripSignal is installed on this device. Fare alerts can reach you by push from your profile.</p> : null;
  }
  if (!visible) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
  };

  const install = async () => {
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice.catch(() => null);
    if (choice?.outcome === 'accepted') setInstalled(true);
    setPromptEvent(null);
    setVisible(false);
  };

  return (
    <div className="install-app" role="region" aria-label="Install the TripSignal app">
      <img src="/icon-192.png" alt="" width={44} height={44} />
      <div className="install-app-copy">
        <strong>Get the TripSignal app</strong>
        {showIosSteps ? (
          <span>Tap Share, then “Add to Home Screen”. Push fare alerts work once it is installed.</span>
        ) : promptEvent ? (
          <span>Install it on this device for push fare alerts, no app store needed.</span>
        ) : (
          <span>Open your browser menu and choose “Install app” or “Add to Home Screen”.</span>
        )}
      </div>
      {promptEvent && !showIosSteps ? (
        <button type="button" className="button button-primary install-app-button" onClick={install}>Install</button>
      ) : null}
      {!alwaysShow ? (
        <button type="button" className="install-app-dismiss" onClick={dismiss} aria-label="Dismiss install banner">×</button>
      ) : null}
    </div>
  );
}
