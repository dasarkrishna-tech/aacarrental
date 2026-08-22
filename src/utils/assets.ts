/**
 * Utility to resolve asset URLs correctly across local dev, AI Studio previews,
 * and GitHub Pages subpath deployments (e.g. /AA-CAR-RENTAL/).
 */
export function getAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }

  // Remove leading slash if any
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // Check if hosted on a GitHub Pages repository subpath (e.g. username.github.io/repo-name)
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')) {
    const segments = window.location.pathname.split('/').filter(Boolean);
    if (segments.length > 0 && !segments[0].includes('.')) {
      return `/${segments[0]}/${cleanPath}`;
    }
  }

  const base = import.meta.env.BASE_URL;
  if (base && base !== '/' && base !== './') {
    return `${base.endsWith('/') ? base : base + '/'}${cleanPath}`;
  }

  return `/${cleanPath}`;
}
