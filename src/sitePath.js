export const SITE_BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path = '/') {
  return `${SITE_BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export function routePath(pathname) {
  if (!SITE_BASE_PATH) return pathname;
  if (pathname === SITE_BASE_PATH) return '/';
  return pathname.startsWith(`${SITE_BASE_PATH}/`) ? pathname.slice(SITE_BASE_PATH.length) : pathname;
}
