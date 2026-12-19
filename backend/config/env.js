const KNOWN_COMPROMISED_SECRETS = new Set([
  'SHINE_GROUP_SUPER_SECRET_KEY_2026_NEON',
  'secret',
  'changeme',
  'jwt_secret',
]);

const VALID_SAME_SITE = new Set(['lax', 'strict', 'none']);

const normalizeOrigin = (value) => {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed === '*') {
    throw new Error('Wildcard CORS origin "*" is not permitted. Specify exact origin URLs in CORS_ORIGINS.');
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid URL in CORS_ORIGINS: "${trimmed}"`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Unsupported protocol in CORS_ORIGINS: "${trimmed}"`);
  }
  return parsed.origin;
};

const parseCorsOrigins = (rawValue, isProd) => {
  if (!rawValue || !rawValue.trim()) {
    if (isProd) {
      throw new Error('CORS_ORIGINS environment variable is required in production.');
    }
    return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  }

  const origins = rawValue
    .split(',')
    .map(normalizeOrigin)
    .filter(Boolean);

  if (origins.length === 0) {
    throw new Error('CORS_ORIGINS must contain at least one valid origin URL.');
  }

  if (isProd) {
    for (const origin of origins) {
      if (origin.startsWith('http://')) {
        throw new Error(`Insecure HTTP origin "${origin}" is not permitted in production CORS_ORIGINS.`);
      }
    }
  }

  return [...new Set(origins)];
};

const parseKeepAliveUrl = (rawUrl, isProd) => {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (isProd && parsed.protocol !== 'https:') return null;
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.origin;
  } catch {
    return null;
  }
};

const loadConfig = (env = process.env) => {
  const nodeEnv = (env.NODE_ENV || 'development').trim().toLowerCase();
  const isProd = nodeEnv === 'production';

  const rawPort = env.PORT !== undefined ? Number(env.PORT) : 5000;
  if (!Number.isInteger(rawPort) || rawPort < 1 || rawPort > 65535) {
    throw new Error('PORT must be a valid integer between 1 and 65535.');
  }

  const jwtSecret = (env.JWT_SECRET || '').trim();
  if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be set and at least 32 characters long.');
  }
  if (KNOWN_COMPROMISED_SECRETS.has(jwtSecret)) {
    throw new Error('JWT_SECRET uses a known compromised/default value. Generate a fresh random secret.');
  }

  let mongoUri = (env.MONGO_URI || '').trim();
  if (!mongoUri) {
    if (isProd) {
      throw new Error('MONGO_URI environment variable is required in production.');
    }
    mongoUri = 'mongodb://127.0.0.1:27017/shine_group';
  }
  if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
    throw new Error('MONGO_URI must start with "mongodb://" or "mongodb+srv://".');
  }

  const corsOrigins = parseCorsOrigins(env.CORS_ORIGINS, isProd);

  const rawSameSite = (env.COOKIE_SAMESITE || 'lax').trim().toLowerCase();
  if (!VALID_SAME_SITE.has(rawSameSite)) {
    throw new Error('COOKIE_SAMESITE must be one of: lax, strict, none.');
  }

  const cookieSecure = isProd || rawSameSite === 'none';
  const cookieDomain = (env.COOKIE_DOMAIN || '').trim() || undefined;

  const adminUsername = (env.ADMIN_USERNAME || '').trim();
  const adminPassword = env.ADMIN_PASSWORD || '';
  const bootstrapAdmin =
    adminUsername && adminPassword
      ? {
          username: adminUsername.toLowerCase(),
          password: adminPassword,
          name: (env.ADMIN_NAME || 'Primary Administrator').trim(),
          email: (env.ADMIN_EMAIL || '').trim().toLowerCase() || undefined,
        }
      : null;

  return Object.freeze({
    nodeEnv,
    isProd,
    port: rawPort,
    mongoUri,
    jwtSecret,
    jwtIssuer: (env.JWT_ISSUER || 'shine-group-api').trim(),
    jwtAudience: (env.JWT_AUDIENCE || 'shine-group-admin').trim(),
    jwtExpiresIn: (env.JWT_EXPIRES_IN || '2h').trim(),
    corsOrigins,
    cookieName: 'shine_auth',
    cookieSameSite: rawSameSite,
    cookieSecure,
    cookieDomain,
    cookieMaxAgeMs: 2 * 60 * 60 * 1000, // 2 hours (matches default JWT expiration)
    seedSampleData: env.SEED_SAMPLE_DATA === 'true' && !isProd,
    renderExternalUrl: parseKeepAliveUrl(env.RENDER_EXTERNAL_URL, isProd),
    bootstrapAdmin,
  });
};

module.exports = { loadConfig, parseCorsOrigins };
