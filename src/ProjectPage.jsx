import { useEffect } from 'react';
import SitePillNavigation from './SitePillNavigation.jsx';
import { sitePath } from './sitePath.js';

function ProjectPage() {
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
        <a className="text-link" href={sitePath('/')}>Retour à l’accueil</a>
      </section>
    </main>
  );
}

export default ProjectPage;
