import { useEffect, useRef, useState } from 'react';
import './ProfileCard.css';

function ProfileCard({
  avatarUrl,
  iconUrl,
  name,
  title,
  handle,
  status = '',
  contactText,
  onContactClick,
  radius = 16,
  holo = 0.8,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  parallax = 8,
  className = '',
}) {
  const rootRef = useRef(null);
  const reducedMotion = useRef(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      reducedMotion.current = preference.matches;
    };

    updateMotion();
    preference.addEventListener('change', updateMotion);
    return () => preference.removeEventListener('change', updateMotion);
  }, []);

  const setPointer = (event) => {
    const root = rootRef.current;
    if (!root || !enableTilt || reducedMotion.current) {
      return;
    }

    const bounds = root.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    const nx = Math.max(-1, Math.min(1, x));
    const ny = Math.max(-1, Math.min(1, y));

    root.style.setProperty('--pc-rotate-x', `${-ny * tiltStrength}deg`);
    root.style.setProperty('--pc-rotate-y', `${nx * tiltStrength}deg`);
    root.style.setProperty('--pc-shift-x', `${nx * parallax}px`);
    root.style.setProperty('--pc-shift-y', `${ny * parallax}px`);
    root.style.setProperty('--pc-pointer-x', `${((nx + 1) / 2) * 100}%`);
    root.style.setProperty('--pc-pointer-y', `${((ny + 1) / 2) * 100}%`);
    root.style.setProperty('--pc-active', '1');
  };

  const resetPointer = () => {
    const root = rootRef.current;
    if (!root) return;

    root.style.setProperty('--pc-rotate-x', '0deg');
    root.style.setProperty('--pc-rotate-y', '0deg');
    root.style.setProperty('--pc-shift-x', '0px');
    root.style.setProperty('--pc-shift-y', '0px');
    root.style.setProperty('--pc-pointer-x', '50%');
    root.style.setProperty('--pc-pointer-y', '50%');
    root.style.setProperty('--pc-active', '0');
  };

  return (
    <article
      ref={rootRef}
      className={`profile-card ${className}`.trim()}
      style={{
        '--pc-radius': `${Math.max(0, radius)}px`,
        '--pc-holo': Math.max(0, Math.min(1, holo)),
        '--pc-glare': Math.max(0, Math.min(1, glare)),
        '--pc-parallax': `${Math.max(0, parallax)}px`,
        '--pc-pattern': iconUrl ? `url("${iconUrl}")` : 'none',
      }}
      onPointerMove={(event) => {
        if (event.pointerType === 'mouse') setPointer(event);
      }}
      onPointerLeave={resetPointer}
    >
      <div className="profile-card__body">
        <div className={`profile-card__tile${name || title ? ' profile-card__tile--labeled' : ''}`}>
          {!imageFailed ? (
            <img
              className="profile-card__photo"
              src={avatarUrl}
              alt={name ? `Portrait de ${name}` : ''}
              draggable="false"
              onError={() => {
                console.error(`Unable to load profile portrait: ${avatarUrl}`);
                setImageFailed(true);
              }}
            />
          ) : (
            <p className="profile-card__image-error" role="alert">
              Le portrait n’a pas pu être chargé.
            </p>
          )}
          <span className="profile-card__holo" aria-hidden="true" />
          <span className="profile-card__glare" aria-hidden="true" />
          {(name || title) && (
            <>
              <div className="profile-card__info">
                {name && <h3 className="profile-card__name">{name}</h3>}
                {title && <p className="profile-card__title">{title}</p>}
              </div>
            </>
          )}
        </div>

        <div className="profile-card__footer">
          <div className="profile-card__meta">
            {handle && <span className="profile-card__handle">@{handle.replace(/^@/, '')}</span>}
            {status && <span className="profile-card__status">{status}</span>}
          </div>
          {contactText && onContactClick && (
            <button
              className="profile-card__contact"
              type="button"
              onClick={onContactClick}
              aria-label={`${contactText} ${name || ''}`.trim()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
              </svg>
              {contactText}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProfileCard;
