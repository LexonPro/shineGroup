const { stripDangerousKeys } = require('../utils/sanitize');

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const ALLOWED_XHR_HEADERS = new Set(['shineclient', 'xmlhttprequest']);

/**
 * Strips MongoDB operator keys ('$' / '.') and prototype-pollution keys
 * from req.body, req.query, and req.params.
 */
const sanitizeRequest = (req, _res, next) => {
  if (req.body && typeof req.body === 'object') {
    stripDangerousKeys(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    stripDangerousKeys(req.query);
  }
  if (req.params && typeof req.params === 'object') {
    stripDangerousKeys(req.params);
  }
  next();
};

/**
 * Prevents browsers, CDNs, and search engines from caching or indexing sensitive endpoints.
 */
const noCacheNoIndex = (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
};

const getOriginFromUrl = (raw) => {
  if (!raw || typeof raw !== 'string') return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
};

/**
 * CSRF protection for cookie-authenticated state-changing requests.
 * Requires a custom X-Requested-With header (blocks simple HTML form CSRF)
 * and verifies Origin/Referer against the exact CORS allowlist.
 */
const createCsrfGuard = (config) => {
  const allowedOrigins = new Set(config.corsOrigins);

  return (req, res, next) => {
    if (!STATE_CHANGING_METHODS.has(req.method)) {
      return next();
    }

    const hasAuthCookie = Boolean(req.cookies && req.cookies[config.cookieName]);
    if (!hasAuthCookie) {
      return next();
    }

    const xRequestedWith = (req.get('X-Requested-With') || '').trim().toLowerCase();
    if (!ALLOWED_XHR_HEADERS.has(xRequestedWith)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: missing required request header.',
      });
    }

    const originHeader = req.get('Origin');
    const refererHeader = req.get('Referer');
    const requestOrigin = originHeader ? getOriginFromUrl(originHeader) : getOriginFromUrl(refererHeader);

    if (requestOrigin && !allowedOrigins.has(requestOrigin)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: cross-origin request rejected.',
      });
    }

    return next();
  };
};

module.exports = {
  sanitizeRequest,
  noCacheNoIndex,
  createCsrfGuard,
};
