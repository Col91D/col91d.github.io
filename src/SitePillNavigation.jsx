import PillNav from './PillNav.tsx';

function SitePillNavigation({ activeHref, className = '', plainPage = false }) {
  const items = [
    { label: 'Accueil', href: plainPage ? '/' : '#home' },
    { label: 'Profil', href: plainPage ? '/#profile' : '#profile' },
    { label: 'Projets', href: '/projets' },
    { label: 'Mentions légales', href: '/mentions-legales' },
  ];

  return (
    <PillNav
      logo={<span className="pill-nav__brand">C</span>}
      logoAlt="Accueil Col91D"
      logoHref={plainPage ? '/' : '#home'}
      items={items}
      activeHref={activeHref}
      defaultActiveIndex={1}
      theme="dark"
      layout="split"
      size="md"
      surface="glass"
      itemStyle="pill"
      hoverEffect="fill"
      indicator="dot"
      highlightColor="var(--color-accent)"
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
