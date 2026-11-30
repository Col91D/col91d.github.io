import { useEffect } from 'react';
import SitePillNavigation from './SitePillNavigation.jsx';

function PlainPage({ title, activeHref, children }) {
  useEffect(() => {
    document.title = `${title} | Col91D`;
  }, [title]);

  return (
    <main className="plain-page">
      <div className="plain-page__content">
        <div className="plain-page__navigation">
          <SitePillNavigation activeHref={activeHref} plainPage />
        </div>
        <article>
          <h1>{title}</h1>
          {children}
        </article>
      </div>
    </main>
  );
}

export function LegalPage() {
  return (
    <PlainPage title="Mentions légales" activeHref="/mentions-legales">
      <section className="plain-page__section">
        <h2>Éditeur du site</h2>
        <p>Nom public : Col91D.</p>
        <p>
          Contact : <a className="text-link" href="https://github.com/Col91D">profil GitHub de Col91D</a>.
        </p>
      </section>

      <section className="plain-page__section">
        <h2>Hébergement</h2>
        <p>
          Les coordonnées de l’hébergeur ne sont pas renseignées dans le projet et doivent être ajoutées
          avant publication.
        </p>
      </section>

      <section className="plain-page__section">
        <h2>Propriété intellectuelle</h2>
        <p>
          Les contenus originaux du site sont attribués à Col91D. Les bibliothèques, marques et logos
          cités restent soumis à leurs licences et droits respectifs.
        </p>
      </section>

      <section className="plain-page__section" id="donnees-personnelles">
        <h2>Données personnelles</h2>
        <p>
          Le site ne comporte pas de formulaire ni de compte utilisateur. Les polices sont chargées depuis
          Google Fonts et les liens externes renvoient vers des services tiers.
        </p>
      </section>
    </PlainPage>
  );
}

export function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projets | Col91D';
  }, []);

  return (
    <main className="projects-page">
      <div className="projects-page__bands" aria-hidden="true">
        {['upper', 'upper-secondary', 'lower', 'lower-secondary'].map((band) => (
          <div className={`projects-page__tape projects-page__tape--${band}`} key={band}>
            <div className="projects-page__tape-track">
              {Array.from({ length: 4 }, (_, index) => (
                <span className="projects-page__tape-label" key={index}>
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path d="M12 3 22 21H2L12 3Z" />
                    <path d="M12 9v5m0 3h.01" />
                  </svg>
                  En construction
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="projects-page__navigation">
        <SitePillNavigation activeHref="/projets" plainPage />
      </div>

      <section className="projects-page__message" aria-labelledby="projects-heading">
        <h1 id="projects-heading">WIP</h1>
        <span className="projects-page__rule" aria-hidden="true" />
        <p>Pas encore de projets publics.</p>
        <a className="text-link" href="/">Retour à l’accueil</a>
      </section>
    </main>
  );
}
