import { useEffect } from 'react';
import CountUp from './CountUp.jsx';
import SitePillNavigation from './SitePillNavigation.jsx';
import { sitePath } from './sitePath.js';

function NotFoundPage() {
  useEffect(() => {
    document.title = '404 | Col91D';
  }, []);

  return (
    <main className="not-found-page">
      <div className="not-found-page__navigation">
        <SitePillNavigation activeHref="/404" plainPage />
      </div>
      <section className="not-found-page__message" aria-labelledby="not-found-heading">
        <h1 id="not-found-heading" aria-label="Erreur 404">
          <CountUp from={0} to={404} duration={1.4} delay={0.1} />
        </h1>
        <p>Cette page n’existe pas ou a été déplacée.</p>
        <a className="text-link" href={sitePath('/')}>Retour à l’accueil</a>
      </section>
    </main>
  );
}

export default NotFoundPage;
