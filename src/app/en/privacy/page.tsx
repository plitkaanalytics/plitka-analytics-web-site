export const metadata = { title: 'Privacy — PLITKA Analytics' };

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container privacy">
        <div className="section__head">
          <h1 className="section__title">Privacy</h1>
        </div>
        <ul>
          <li>Google Analytics runs only if you agree.</li>
          <li>Ad personalisation is off.</li>
          <li>You can change your mind at any time: “Cookie settings” at the bottom of the page.</li>
        </ul>
        <details className="privacy__full">
          <summary>Full text</summary>
          <h2>Who we are</h2>
          <p>
            plitka.agency is run by the non-governmental organization “Plitka analytics”, Ukrainian
            registration number (EDRPOU) 46256880. For privacy questions, write to{' '}
            <a href="mailto:plitka.analytic@gmail.com">plitka.analytic@gmail.com</a>.
          </p>

          <h2>Site statistics</h2>
          <p>
            <strong>Google Analytics</strong> runs only if you agree. It sets the <code>_ga</code> and{' '}
            <code>_ga_*</code> cookies for up to two years and sends Google data on the pages you visit,
            where you came from, your device and browser type, and your approximate location. Google
            may process this data outside your country, including in the United States. We have
            turned ad personalisation off. See{' '}
            <a href="https://policies.google.com/technologies/partner-sites">how Google uses this data</a>.
          </p>
          <p>
            <strong>Vercel Web Analytics</strong> counts page views without cookies. Vercel also hosts
            this site, so its servers receive technical request data, including your IP address.
          </p>

          <h2>Content from other sites</h2>
          <p>
            Fonts load from Google Fonts. Articles may include YouTube videos, X posts and maps.
            When you open a page that has them, those services see your IP address and may set their
            own cookies under their own rules. Our banner does not control them.
          </p>

          <h2>Writing to us</h2>
          <p>
            If you email us, we receive your address and whatever you send, and use it to reply and
            to handle your request.
          </p>

          <h2>Your choice</h2>
          <p>
            You can change or withdraw consent at any time through “Cookie settings” at the bottom of
            every page. If you decline, Google Analytics is switched off and its cookies are deleted.
            The site works the same either way, and your choice is stored in your browser.
          </p>
          <p>
            You can ask us to show, correct or delete the data we hold about you, and you can complain
            to a data protection authority. In Ukraine this is the Parliament Commissioner for Human Rights.
          </p>
          <p>Updated 30 December 2026.</p>
        </details>
      </div>
    </section>
  );
}
