
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import avatarUrl from '../.agents/page2/avatar.png';
import patternUrl from '../.agents/page2/pattern.png';
import LogoLoop from './LogoLoop.jsx';
import GridScan from './GridScan.tsx';
import FolderFloat from './FolderFloat.tsx';
import LegalPage from './LegalPage.jsx';
import ProfileCard from './ProfileCard.jsx';
import ProjectPage from './ProjectPage.jsx';
import SitePillNavigation from './SitePillNavigation.jsx';
import ShapeWaves from './ShapeWaves.tsx';
import { routePath, sitePath } from './sitePath.js';

const NotFoundPage = lazy(() => import('./NotFoundPage.jsx'));
const PROFILE_FOLDER1 = ["Vive l'Open Source", "Recherche sur les LLMs", "Never stop learning"];
const PROFILE_FOLDER2 = ['Prototyper', 'Développer', 'Travailler'];

function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const heroRef = useRef(null);
  const heroTitleRef = useRef(null);
  const [waveColors] = useState(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      color: styles.getPropertyValue('--color-wave').trim(),
      hoverColor: styles.getPropertyValue('--color-wave-hover').trim(),
      backgroundColor: styles.getPropertyValue('--color-wave-background').trim(),
    };
  });
  const [gridScanColors] = useState(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      linesColor: styles.getPropertyValue('--color-grid-lines').trim(),
      scanColor: styles.getPropertyValue('--color-grid-scan').trim(),
    };
  });
  const [waveTypography, setWaveTypography] = useState(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      fontFamily: styles.getPropertyValue('--font-display').trim(),
      fontWeight: styles.getPropertyValue('--display-weight').trim() || '800',
      letterSpacing: 'normal',
      textSize: 0.3,
    };
  });

  useEffect(() => {
    const hero = heroRef.current;
    const heading = heroTitleRef.current;
    if (!hero || !heading) return undefined;

    let cancelled = false;
    const updateMaskTypography = () => {
      if (cancelled) return;
      const heroHeight = hero.getBoundingClientRect().height;
      if (!heroHeight) return;

      const styles = getComputedStyle(heading);
      const fontSize = Number.parseFloat(styles.fontSize);
      if (!Number.isFinite(fontSize)) return;

      const next = {
        fontFamily: styles.fontFamily,
        fontWeight: styles.fontWeight,
        letterSpacing: styles.letterSpacing,
        textSize: fontSize / heroHeight,
      };
      setWaveTypography((current) => (
        current.fontFamily === next.fontFamily
        && current.fontWeight === next.fontWeight
        && current.letterSpacing === next.letterSpacing
        && Math.abs(current.textSize - next.textSize) < 0.001
          ? current
          : next
      ));
    };

    const observer = new ResizeObserver(updateMaskTypography);
    observer.observe(hero);
    observer.observe(heading);
    updateMaskTypography();
    void document.fonts.ready.then(updateMaskTypography);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let minimumTime;

    const assetsReady = Promise.all(
      [avatarUrl, patternUrl].map(async (source) => {
        const image = new Image();
        image.src = source;

        try {
          await image.decode();
        } catch (error) {
          console.error(`Unable to load site image: ${source}`, error);
        }
      }),
    );
    const minimumLoadingTime = new Promise((resolve) => {
      minimumTime = window.setTimeout(resolve, 350);
    });

    Promise.all([document.fonts.ready, assetsReady, minimumLoadingTime]).then(() => {
      if (!cancelled) setIsLoading(false);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(minimumTime);
    };
  }, []);

  return (
    <>
      {isLoading && (
        <div className="loading-screen" role="status" aria-live="polite">
          <span className="loading-screen__mark" aria-hidden="true" />
          <span>Chargement de la page…</span>
        </div>
      )}

      <a className="skip-link" href="#profile">Aller au contenu</a>

      <main id="main">
        <section ref={heroRef} className="hero" id="home" aria-labelledby="hero-title">
          <ShapeWaves
            text="float()"
            {...waveTypography}
            shapes="mixed"
            cellSize={16}
            dotSize={0.3}
            {...waveColors}
            speed={0.8}
            scale={1}
            contrast={1}
            brightness={0.34}
            flow={0}
            direction={0}
            fade={0.24}
            interactive
            splashRadius={40}
            splashStrength={0.8}
            glow={0.9}
            intro={!isLoading}
            introDuration={1.6}
            paused={isLoading}
            onError={(error) => console.error('ShapeWaves failed:', error)}
            className="wave-field"
          />

          <div className="hero__content">
            <h1 ref={heroTitleRef} className="hero__title" id="hero-title">float()</h1>
            <p className="hero__project hero__wordmark">PORTFOLIO</p>
          </div>

          <a className="hero__scroll" href="#profile" aria-label="Défiler jusqu’au profil">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v15m0 0 7-7m-7 7-7-7" />
            </svg>
          </a>
        </section>

        <section className="page-two" id="profile" aria-labelledby="profile-heading">
          <GridScan
            aria-hidden="true"
            className="page-two__scan"
            {...gridScanColors}
            cells={12}
            depthFade={0.88}
            parallax={0}
            points={false}
            reflection={0.08}
            shading={0.3}
            scanDuration={5}
            scanDelay={3}
            scanWidth={0.45}
            scanIntensity={0.55}
            trail={0.18}
            glow={0.2}
            interactive={false}
            clickEffect="none"
          />

          <div className="page-two__navigation container">
            <SitePillNavigation className="page-two__pill" />
          </div>
          <div className="page-two__layout container">
            <div className="profile-intro">
              <h2 id="profile-heading">Salut, moi, c’est Colin.</h2>
                <div className="profile-intro__folders">
                  <FolderFloat
                  className="profile-intro__folder"
                  items={PROFILE_FOLDER1}
                  label="À propos de moi"
                  sublabel=""
                  trigger="hover"
                  closeOnSelect
                  physics
                  drift={0.35}
                  folderColor="var(--color-ink-2)"
                  frontColor="var(--color-ink-2)"                  paperColor="var(--color-paper)"
                  itemColor="var(--color-paper)"
                  itemTextColor="var(--color-ink)"
                  labelColor="var(--color-paper)"
                  width={180}
                  height={148}
                  spread={100}
                />
                <FolderFloat
                  className="profile-intro__folder"
                  items={PROFILE_FOLDER2}
                  label="J'aime bien"
                  sublabel=""
                  trigger="hover"
                  closeOnSelect
                  physics
                  drift={0.35}
                  folderColor="var(--color-ink-2)"
                  frontColor="var(--color-ink-2)"
                  paperColor="var(--color-paper)"
                  itemColor="var(--color-paper)"
                  itemTextColor="var(--color-ink)"
                  labelColor="var(--color-paper)"
                  width={180}
                  height={148}
                  spread={100}
                  />
                </div>
            </div>

            <ProfileCard
              avatarUrl={avatarUrl}
              iconUrl={patternUrl}
              name="Col91D"
              title="Étudiant"
              handle="col91d"
              status=""
              contactText="Voir GitHub"
              onContactClick={() => window.open('https://github.com/Col91D', '_blank', 'noopener,noreferrer')}
              radius={16}
              holo={0.8}
              glare={0.5}
              tiltStrength={12}
              parallax={8}
              enableTilt
            />
          </div>

          <section className="tools container" aria-labelledby="tools-heading">
            <h2 id="tools-heading">Mes langages et outils</h2>
            <LogoLoop />
          </section>

          <footer className="page-footer container">
            <span>Col91D</span>
            <nav aria-label="Liens du site">
              <a className="text-link" href={sitePath('/projets')}>Projets</a>
              <a className="text-link" href={sitePath('/mentions-legales')}>Mentions légales</a>
              <a className="text-link" href={`${sitePath('/mentions-legales')}#donnees-personnelles`}>Confidentialité</a>
            </nav>
          </footer>
        </section>
      </main>
    </>
  );
}

function App() {
  const path = routePath(window.location.pathname).replace(/\/+$/, '') || '/';

  if (path === '/') return <HomePage />;
  if (path === '/mentions-legales') return <LegalPage />;
  if (path === '/projets') return <ProjectPage />;
  return (
    <Suspense fallback={null}>
      <NotFoundPage />
    </Suspense>
  );
}

export default App;
