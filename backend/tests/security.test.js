const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const http = require('node:http');
const jwt = require('jsonwebtoken');

const { loadConfig, parseCorsOrigins } = require('../config/env');
const {
  sanitizeText,
  sanitizeEmail,
  sanitizePhone,
  validatePasswordStrength,
  stripDangerousKeys,
} = require('../utils/sanitize');
const { createApp } = require('../server');
const Admin = require('../models/Admin');

const TEST_SECRET = crypto.randomBytes(48).toString('hex');

const createTestConfig = (overrides = {}) => ({
  ...loadConfig({
    NODE_ENV: 'production',
    PORT: '5000',
    MONGO_URI: 'mongodb://127.0.0.1:27017/shine_group_test',
    JWT_SECRET: TEST_SECRET,
    CORS_ORIGINS: 'https://shinegroup.example.com',
    COOKIE_SAMESITE: 'lax',
  }),
  ...overrides,
});

const startTestServer = async (config) => {
  const app = createApp(config);
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  return { server, baseUrl, close: () => new Promise((resolve) => server.close(resolve)) };
};

test('env validation rejects missing, short, and compromised JWT secrets', () => {
  assert.throws(() => loadConfig({ NODE_ENV: 'production', MONGO_URI: 'mongodb://x', CORS_ORIGINS: 'https://a.com' }));
  assert.throws(() =>
    loadConfig({ NODE_ENV: 'production', JWT_SECRET: 'too-short', MONGO_URI: 'mongodb://x', CORS_ORIGINS: 'https://a.com' })
  );
  assert.throws(() =>
    loadConfig({
      NODE_ENV: 'production',
      JWT_SECRET: 'SHINE_GROUP_SUPER_SECRET_KEY_2026_NEON',
      MONGO_URI: 'mongodb://x',
      CORS_ORIGINS: 'https://a.com',
    })
  );
});

test('env validation rejects wildcard and insecure HTTP CORS origins in production', () => {
  assert.throws(() => parseCorsOrigins('*', true));
  assert.throws(() => parseCorsOrigins('http://insecure.example.com', true));
  assert.deepEqual(parseCorsOrigins('https://a.example.com, https://b.example.com/', true), [
    'https://a.example.com',
    'https://b.example.com',
  ]);
});

test('sanitizers strip HTML markup, control chars, Mongo operators, and prototype pollution keys', () => {
  assert.equal(sanitizeText('<script>alert(1)</script>Hello\u0000 World'), 'alert(1)Hello World');
  assert.equal(sanitizeEmail('  USER@Example.COM  '), 'user@example.com');
  assert.equal(sanitizeEmail('not-an-email'), null);
  assert.equal(sanitizePhone('+91 8176991385'), '+91 8176991385');
  assert.equal(sanitizePhone('abc123'), null);

  const payload = JSON.parse('{"name":"Alice","$ne":"","a.b":"x","__proto__":{"polluted":true},"nested":{"$gt":0,"ok":1}}');
  stripDangerousKeys(payload);
  assert.equal(payload.name, 'Alice');
  assert.equal('$ne' in payload, false);
  assert.equal('a.b' in payload, false);
  assert.equal(Object.hasOwn(payload, '__proto__'), false);
  assert.equal(({}).polluted, undefined);
  assert.equal('$gt' in payload.nested, false);
  assert.equal(payload.nested.ok, 1);
});

test('password policy enforces length, complexity, and 72-byte cap', () => {
  assert.ok(validatePasswordStrength('admin123'));
  assert.ok(validatePasswordStrength('alllowercase1!'));
  assert.ok(validatePasswordStrength('ALLUPPERCASE1!'));
  assert.ok(validatePasswordStrength('NoDigitsHere!Aa'));
  assert.ok(validatePasswordStrength('NoSpecialChar1A'));
  assert.ok(validatePasswordStrength('A1!a'.repeat(20)));
  assert.equal(validatePasswordStrength('Str0ng!Pass#2026'), null);
});

test('HTTP security headers, removed /auth/reset backdoor, strict CORS, and health routes', async () => {
  const { baseUrl, close } = await startTestServer(createTestConfig());
  try {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.equal(health.headers.get('x-powered-by'), null);
    assert.equal(health.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(health.headers.get('x-frame-options'), 'DENY');
    assert.ok(health.headers.get('content-security-policy'));
    assert.ok(health.headers.get('strict-transport-security'));
    assert.ok(health.headers.get('permissions-policy'));

    const rootHealth = await fetch(`${baseUrl}/health`);
    assert.equal(rootHealth.status, 200);

    // /api/auth/reset MUST NOT exist anymore
    const resetRes = await fetch(`${baseUrl}/api/auth/reset`);
    assert.equal(resetRes.status, 404);
    assert.equal(resetRes.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.match(resetRes.headers.get('cache-control') || '', /no-store/);

    // Disallowed CORS origin rejected with 403 JSON
    const badCors = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://evil.example.net' },
    });
    assert.equal(badCors.status, 403);
    assert.equal(badCors.headers.get('access-control-allow-origin'), null);

    // Allowed CORS origin succeeds with exact echo
    const goodCors = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://shinegroup.example.com' },
    });
    assert.equal(goodCors.status, 200);
    assert.equal(goodCors.headers.get('access-control-allow-origin'), 'https://shinegroup.example.com');
    assert.equal(goodCors.headers.get('access-control-allow-credentials'), 'true');
  } finally {
    await close();
  }
});

test('protected admin routes reject missing/invalid tokens and CSRF cookie requests without X-Requested-With', async () => {
  const config = createTestConfig();
  const { baseUrl, close } = await startTestServer(config);
  try {
    for (const path of ['/api/auth/profile', '/api/auth/admins', '/api/inquiries', '/api/stats/dashboard']) {
      const res = await fetch(`${baseUrl}${path}`);
      assert.equal(res.status, 401, `Expected 401 for ${path}`);
    }

    // Wrong-secret JWT rejected
    const forged = jwt.sign({ sub: '507f1f77bcf86cd799439011', role: 'superadmin', tv: 0 }, 'wrong-secret');
    const forgedRes = await fetch(`${baseUrl}/api/inquiries`, {
      headers: { Authorization: `Bearer ${forged}` },
    });
    assert.equal(forgedRes.status, 401);

    // CSRF guard blocks cookie-bearing POST without custom X-Requested-With header
    const csrfRes = await fetch(`${baseUrl}/api/auth/admins`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: 'shine_auth=dummyvalue',
        Origin: 'https://shinegroup.example.com',
      },
      body: JSON.stringify({}),
    });
    assert.equal(csrfRes.status, 403);

    // Invalid Origin with cookie rejected
    const badOriginCsrf = await fetch(`${baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: {
        'X-Requested-With': 'ShineClient',
        Cookie: 'shine_auth=dummyvalue',
        Origin: 'https://attacker.example.org',
      },
    });
    assert.equal(badOriginCsrf.status, 403);
  } finally {
    await close();
  }
});

test('public inquiry endpoints reject malformed JSON, oversized payloads, and invalid fields', async () => {
  const { baseUrl, close } = await startTestServer(createTestConfig());
  try {
    const badJson = await fetch(`${baseUrl}/api/inquiries/education`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"bad":',
    });
    assert.equal(badJson.status, 400);

    const tooLarge = await fetch(`${baseUrl}/api/inquiries/education`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'x'.repeat(20000) }),
    });
    assert.equal(tooLarge.status, 413);

    const badEmail = await fetch(`${baseUrl}/api/inquiries/education`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Alice',
        phone: '+91 8176991385',
        email: 'invalid',
        interestedCollege: 'UG',
        message: 'Hello world',
      }),
    });
    assert.equal(badEmail.status, 400);
  } finally {
    await close();
  }
});

test('RBAC authorizes/denies roles properly and login rate limiter returns 429', async () => {
  const config = createTestConfig();
  const fakeAuthMiddleware = {
    protect: (req, res, next) => {
      const role = req.get('X-Test-Role');
      if (!role) return res.status(401).json({ success: false, message: 'Auth required' });
      req.admin = { _id: '507f1f77bcf86cd799439011', role, isActive: true };
      return next();
    },
    authorize: (...allowedRoles) => (req, res, next) => {
      if (!req.admin || !allowedRoles.includes(req.admin.role)) {
        return res.status(403).json({ success: false, message: 'Forbidden' });
      }
      return next();
    },
  };

  const app = createApp(config, { authMiddleware: fakeAuthMiddleware });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // Non-admin role cannot access admin-only dashboard stats
    const userRes = await fetch(`${baseUrl}/api/stats/dashboard`, {
      headers: { 'X-Test-Role': 'viewer' },
    });
    assert.equal(userRes.status, 403);

    // Regular admin cannot delete another admin (superadmin-only)
    const deleteAdminRes = await fetch(`${baseUrl}/api/auth/admins/507f1f77bcf86cd799439012`, {
      method: 'DELETE',
      headers: { 'X-Test-Role': 'admin' },
    });
    assert.equal(deleteAdminRes.status, 403);

    // Login rate limiter triggers 429 after 10 failed attempts
    let lastStatus = 0;
    for (let i = 0; i < 11; i += 1) {
      const res = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'a', password: 'b' }),
      });
      lastStatus = res.status;
    }
    assert.equal(lastStatus, 429);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('Admin model hides sensitive fields, enforces role enum, and uses bcrypt cost 12', async () => {
  const admin = new Admin({
    username: 'testadmin',
    name: 'Test Admin',
    email: 'admin@example.com',
    password: 'hashed-value-placeholder',
    role: 'admin',
    failedLoginAttempts: 3,
    lockUntil: new Date(Date.now() + 60000),
  });

  await admin.validate();
  assert.equal(Admin.BCRYPT_ROUNDS, 12);
  assert.equal(Admin.schema.path('password').options.select, false);

  const json = admin.toJSON();
  assert.equal('password' in json, false);
  assert.equal('failedLoginAttempts' in json, false);
  assert.equal('lockUntil' in json, false);
  assert.equal('__v' in json, false);

  const badRole = new Admin({
    username: 'badrole',
    password: 'x',
    role: 'owner',
  });
  await assert.rejects(() => badRole.validate(), (err) => Boolean(err.errors?.role));
});
