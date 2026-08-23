/**
 * Utility to resolve asset URLs correctly across local dev, AI Studio previews,
 * GitHub Pages subpath deployments (e.g. /AA-CAR-RENTAL/), Netlify, and custom domains.
 */
export function getAssetUrl(path: string): string {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  const base = import.meta.env.BASE_URL;
  // If path is already prefixed with base URL or starts with assets, return as-is
  if (base && base !== '/' && base !== './' && path.startsWith(base)) {
    return path;
  }

  // Remove leading slash if any
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // Check if hosted on a GitHub Pages repository subpath (e.g. username.github.io/repo-name)
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')) {
    const segments = window.location.pathname.split('/').filter(Boolean);
    if (segments.length > 0 && !segments[0].includes('.')) {
      const repoName = segments[0];
      // Prevent double prefixing if path already includes the repo name
      if (cleanPath.startsWith(`${repoName}/`)) {
        return `/${cleanPath}`;
      }
      return `/${repoName}/${cleanPath}`;
    }
  }

  if (base && base !== '/' && base !== './') {
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    if (cleanPath.startsWith(normalizedBase.replace(/^\//, ''))) {
      return `/${cleanPath}`;
    }
    return `${normalizedBase}${cleanPath}`;
  }

  return `/${cleanPath}`;
}

/**
 * Returns a reliable inline SVG data URI representing a stylized car silhouette.
 * Used as a zero-dependency fallback that never fails with 401/403/404 errors.
 */
export function getCarFallbackSvg(name = 'Self-Drive Car', category = 'Car'): string {
  const cleanName = (name || 'Self-Drive Car').replace(/[<>&"]/g, '');
  const cleanCategory = (category || 'Car').replace(/[<>&"]/g, '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#f1f5f9"/>
      </linearGradient>
      <linearGradient id="carBody" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#334155"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bgGrad)"/>
    <circle cx="400" cy="225" r="180" fill="#e2e8f0" opacity="0.4"/>
    <path d="M 80 340 L 720 340" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    <path d="M 170 290 C 180 260 210 230 260 220 L 350 170 C 380 150 420 150 500 150 L 600 210 C 650 220 680 250 690 290 C 695 305 685 315 670 315 L 620 315 C 615 280 585 255 550 255 C 515 255 485 280 480 315 L 340 315 C 335 280 305 255 270 255 C 235 255 205 280 200 315 L 150 315 C 135 315 125 305 130 290 Z" fill="url(#carBody)"/>
    <path d="M 355 180 L 285 220 L 425 220 L 425 165 C 395 165 370 170 355 180 Z" fill="#94a3b8" opacity="0.6"/>
    <path d="M 445 165 L 445 220 L 580 220 L 510 170 C 485 165 460 165 445 165 Z" fill="#94a3b8" opacity="0.6"/>
    <circle cx="270" cy="315" r="40" fill="#0f172a"/>
    <circle cx="270" cy="315" r="24" fill="#64748b"/>
    <circle cx="270" cy="315" r="10" fill="#0f172a"/>
    <circle cx="550" cy="315" r="40" fill="#0f172a"/>
    <circle cx="550" cy="315" r="24" fill="#64748b"/>
    <circle cx="550" cy="315" r="10" fill="#0f172a"/>
    <rect x="665" y="260" width="18" height="10" rx="3" fill="#38bdf8"/>
    <rect x="135" y="265" width="14" height="9" rx="2" fill="#ef4444"/>
    <text x="400" y="65" font-family="system-ui, sans-serif" font-size="20" font-weight="bold" fill="#0f172a" text-anchor="middle">${cleanName}</text>
    <text x="400" y="92" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" fill="#059669" text-anchor="middle">AA Car Rental Goa • ${cleanCategory}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

