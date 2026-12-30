/** Google Analytics (GA4) вантажиться лише на робочому домені й лише після згоди читача. */
export const GA_ID = 'G-6NW9W679KE';

export type Consent = 'granted' | 'denied' | 'unset';

const KEY = 'plitka-consent';
const EVENT = 'plitka-consent-change';

let memory: Consent | null = null;

export function readConsent(): Consent {
  if (memory) return memory;
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : 'unset';
  } catch {
    return 'unset';
  }
}

export function subscribeConsent(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function writeConsent(value: Consent) {
  const before = readConsent();
  // Приватний режим може блокувати сховище: вибір тоді діє до перезавантаження.
  memory = value;
  try {
    if (value === 'unset') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {}

  if (value !== 'granted') {
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;
    clearGaCookies();
  } else if (before !== 'granted') {
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = false;
  }
  window.dispatchEvent(new Event(EVENT));
}

function clearGaCookies() {
  const host = location.hostname.replace(/^www\./, '');
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim();
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
