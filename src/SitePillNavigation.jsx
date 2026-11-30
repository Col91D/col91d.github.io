import PillNav from './PillNav.tsx';
import { sitePath } from './sitePath.js';

function SitePillNavigation({ activeHref, className = '', plainPage = false }) {
  const homeHref = sitePath('/');
  const items = [
    { label: 'Accueil', href: plainPage ? homeHref : '#home' },
    { label: 'Profil', href: plainPage ? `${homeHref}#profile` : '#profile' },
    { label: 'Projets', href: sitePath('/projets') },
    { label: 'Mentions légales', href: sitePath('/mentions-legales') },
  ];

  return (
    <PillNav
      items={items}
      activeHref={activeHref ? sitePath(activeHref) : undefined}
      defaultActiveIndex={1}
      theme="dark"
      layout="split"
      size="md"
      surface="glass"
      itemStyle="pill"
      hoverEffect="fill"
      indicator="dot"
      highlightColor="var(--color-grid-scan)"
      highlightTextColor="var(--color-accent-ink)"
      barColor="color-mix(in oklch, var(--color-paper) 10%, transparent)"
      textColor="var(--color-paper)"
      collapse="auto"
      ariaLabel="Navigation principale"
      className={className}
    />
  );
}

export default SitePillNavigation;
