'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { GA_ID, readConsent, subscribeConsent, writeConsent, type Consent } from '@/lib/consent';

const text = {
  uk: {
    label: 'Згода на cookies',
    body: 'Хочемо знати, які матеріали читають, і для цього просимо дозволу на cookies Google Analytics. Без вашої згоди він не вмикається.',
    more: 'Докладніше',
    yes: 'Дозволити',
    no: 'Відхилити',
    settings: 'Налаштування cookies',
  },
  en: {
    label: 'Cookie consent',
    body: 'We would like to know which articles are read, so we ask to use Google Analytics cookies. It stays off unless you agree.',
    more: 'Learn more',
    yes: 'Allow',
    no: 'Decline',
    settings: 'Cookie settings',
  },
};

const onServer = () => null;

export default function CookieConsent() {
  const pathname = usePathname();
  const consent = useSyncExternalStore<Consent | null>(subscribeConsent, readConsent, onServer);

  if (consent === null || pathname.startsWith('/keystatic')) return null;

  if (consent === 'granted') {
    if (!/^(www\.)?plitka\.agency$/.test(window.location.hostname)) return null;
    return (
      <>
        <Script id="ga-init">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      </>
    );
  }

  if (consent === 'denied') return null;

  const en = pathname === '/en' || pathname.startsWith('/en/');
  const t = en ? text.en : text.uk;

  return (
    <section className="consent" aria-label={t.label} lang={en ? 'en' : 'uk'}>
      <p className="consent__text">
        {t.body} <Link href={en ? '/en/privacy' : '/privacy'}>{t.more}</Link>
      </p>
      <div className="consent__actions">
        <button type="button" onClick={() => writeConsent('denied')}>{t.no}</button>
        <button type="button" onClick={() => writeConsent('granted')}>{t.yes}</button>
      </div>
    </section>
  );
}

/** Повертає банер, щоб читач міг змінити або відкликати згоду. */
export function CookieSettingsButton({ locale }: { locale: 'uk' | 'en' }) {
  return (
    <button type="button" className="footer__cookies" onClick={() => writeConsent('unset')}>
      {text[locale].settings}
    </button>
  );
}
