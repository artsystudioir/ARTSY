/**
 * Safely resolves public asset URLs (e.g. "/assets/..." or "assets/...")
 * against Vite's `import.meta.env.BASE_URL` without duplicate slashes.
 *
 * - Leaves `data:`, `blob:`, `http://`, `https://`, protocol-relative CDN URLs,
 *   and `/api/` endpoints untouched.
 * - Falls back to `'/'` outside Vite runtime (e.g. Node/tsx unit tests).
 * - Is idempotent if the path is already prefixed with the active base URL.
 */
function normalizeBaseUrl(rawBase: string): string {
  const trimmed = rawBase.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  if (trimmed === '.' || trimmed === './') {
    return './';
  }
  if (trimmed.startsWith('./')) {
    const rest = trimmed.slice(2).replace(/\/{2,}/g, '/').replace(/^\/+|\/+$/g, '');
    return rest ? `./${rest}/` : './';
  }
  const collapsed = trimmed.replace(/\/{2,}/g, '/').replace(/^\/+|\/+$/g, '');
  return collapsed ? `/${collapsed}/` : '/';
}

export function getAppBaseUrl(): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    typeof import.meta.env === 'object' &&
    typeof import.meta.env?.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/';
  return normalizeBaseUrl(envBase);
}

export function resolveAssetUrl(rawPath?: string | null, baseOverride?: string): string {
  if (!rawPath) return '';
  const trimmed = rawPath.trim();
  if (!trimmed) return '';

  // Keep inline, blob, external, protocol-relative domain, and API URLs intact.
  if (
    /^(?:data:|blob:|https?:\/\/|\/api\/|api\/)/i.test(trimmed) ||
    /^\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+/i.test(trimmed)
  ) {
    return trimmed;
  }

  const base = normalizeBaseUrl(baseOverride ?? getAppBaseUrl());

  // Already prefixed with the active non-root base (avoid double-prefixing).
  if (base !== '/' && base !== './' && trimmed.startsWith(base)) {
    const suffix = trimmed.slice(base.length).replace(/^\/+/, '');
    return `${base}${suffix}`;
  }

  const cleanPath = trimmed.replace(/^(?:\.\/)+/, '').replace(/^\/+/, '');
  return `${base}${cleanPath}`;
}
