const normalizeRoute = (raw, fallback) => {
  if (!raw || typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const cleaned = withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') : withLeadingSlash;
  return /^\/[a-zA-Z0-9/_-]+$/.test(cleaned) ? cleaned : fallback;
};

export const ADMIN_LOGIN_PATH = normalizeRoute(import.meta.env.VITE_ADMIN_LOGIN_PATH, '/portal-access');
export const ADMIN_DASHBOARD_PATH = normalizeRoute(import.meta.env.VITE_ADMIN_DASHBOARD_PATH, '/portal-console');
