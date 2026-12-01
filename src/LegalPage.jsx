import { useEffect } from 'react';
import SitePillNavigation from './SitePillNavigation.jsx';

function LegalPage() {
  useEffect(() => {
    document.title = 'Mentions légales | Col91D';
  }, []);

  return (
    <main className="plain-page">
      <div className="plain-page__content">
        <div className="plain-page__navigation">
          <SitePillNavigation activeHref="/mentions-legales" plainPage />
        </div>
        <article>
          <h1>Mentions légales</h1>
          <section className="plain-page__section">
            <h2>Website Editor</h2>
            <p>Public Name : Col91D (individual)</p>
            <p>-----BEGIN PUBLIC KEY-----<br />MCowBQYDK2VwAyEAcpHqLpnNoPYA0CXUc4QiqB/bELijIQMo//jnO9yyT7Y=<br />-----END PUBLIC KEY-----</p>
            <p>
              Contact : <a className="text-link" href="https://github.com/Col91D"> Col91D on GitHub</a>.
            </p>
          </section>

          <section className="plain-page__section">
            <h2>Hosting</h2>
            <p><strong>- Github Pages</strong><br /> GitHub, Inc. <br /> 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis
            </p>
            <a className="text-link" href="https://pages.github.com">Official Website</a>
          </section>

          <section className="plain-page__section">
            <h2>Licenses</h2>
            <p>
              <strong>- ReactBits Open Source Designs</strong><br />Copyright (c) 2026 David Haz licensed under the MIT +  Commons Clause License Condition v1.0
            </p>
            <p>
              <strong>- Float()</strong> <br /> Copyright (c) 2026 Col91D licensed under the MIT license.
            </p>
          </section>

          <section className="plain-page__section" id="donnees-personnelles">
            <h2>How we handle your data</h2>
            <p>
              The website does not track visitors or display advertisements; however, Google Fonts may collect visitors' IP addresses and browser information when loading fonts, while GitHub may collect technical data such as IP addresses, User-Agent information, security data, timestamps, and HTTP requests.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

export default LegalPage;
