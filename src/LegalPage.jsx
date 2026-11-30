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
        </article>
      </div>
    </main>
  );
}

export default LegalPage;
