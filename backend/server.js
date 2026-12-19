const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');

dotenv.config();

const { loadConfig } = require('./config/env');
const { connectDB, closeDB } = require('./config/db');
const Admin = require('./models/Admin');
const EducationInquiry = require('./models/EducationInquiry');
const VenturesInquiry = require('./models/VenturesInquiry');
const SecurityInquiry = require('./models/SecurityInquiry');
const { sanitizeRequest, createCsrfGuard } = require('./middleware/securityMiddleware');
const { createRateLimiters } = require('./middleware/rateLimiters');
const { createAuthMiddleware } = require('./middleware/authMiddleware');
const { notFoundHandler, createErrorHandler } = require('./middleware/errorMiddleware');
const { createAuthRouter } = require('./routes/auth');
const { createInquiriesRouter } = require('./routes/inquiries');
const { createStatsRouter } = require('./routes/stats');
const { USERNAME_REGEX, validatePasswordStrength } = require('./utils/sanitize');

const createCorsOptions = (config) => {
  const allowedOrigins = new Set(config.corsOrigins);
  return {
    origin: (origin, callback) => {
      // Allow non-browser / same-origin health checks without Origin header
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      const err = new Error('Origin not permitted');
      err.code = 'CORS_DENIED';
      return callback(err);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    maxAge: 600,
    optionsSuccessStatus: 204,
  };
};

const createApp = (config, options = {}) => {
  const app = express();
  const rateLimiters = options.rateLimiters || createRateLimiters();
  const authMiddleware = options.authMiddleware || createAuthMiddleware(config);

  app.disable('x-powered-by');
  app.set('trust proxy', config.isProd ? 1 : false);

  // Strict security headers for JSON API responses
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'none'"],
          frameAncestors: ["'none'"],
          baseUri: ["'none'"],
          formAction: ["'none'"],
        },
      },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      frameguard: { action: 'deny' },
      referrerPolicy: { policy: 'no-referrer' },
      hsts: config.isProd
        ? {
            maxAge: 31536000,
            includeSubDomains: true,
            preload: true,
          }
        : false,
    })
  );

  app.use((_req, res, next) => {
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    next();
  });

  app.use(cors(createCorsOptions(config)));
  app.use(cookieParser());
  app.use(express.json({ limit: '16kb', strict: true }));
  app.use(express.urlencoded({ extended: false, limit: '16kb' }));
  app.use(sanitizeRequest);
  app.use(createCsrfGuard(config));

  // Public health & status endpoints
  app.get('/', (_req, res) => {
    res.json({
      success: true,
      message: 'Shine Group Corporate API',
      status: 'ONLINE',
    });
  });

  const healthHandler = (_req, res) => {
    res.status(200).json({
      success: true,
      status: 'OK',
    });
  };
  app.get('/health', healthHandler);
  app.get('/api/health', healthHandler);

  // Rate-limited API routes
  app.use('/api', rateLimiters.globalApiLimiter);
  app.use('/api/auth', createAuthRouter({ config, authMiddleware, rateLimiters }));
  app.use('/api/inquiries', createInquiriesRouter({ authMiddleware, rateLimiters }));
  app.use('/api/stats', createStatsRouter({ authMiddleware }));

  // Clean JSON 404 & global error handler (no stack trace leaks)
  app.use(notFoundHandler);
  app.use(createErrorHandler(config.isProd));

  return app;
};

const seedInitialAdmin = async (config) => {
  const adminCount = await Admin.countDocuments();
  if (adminCount > 0) {
    return;
  }

  if (!config.bootstrapAdmin) {
    console.warn(
      '[SEED] No administrator accounts exist. Set ADMIN_USERNAME and strong ADMIN_PASSWORD, or run "node scripts/createAdmin.js".'
    );
    return;
  }

  const { username, password, name, email } = config.bootstrapAdmin;
  if (!USERNAME_REGEX.test(username)) {
    throw new Error('ADMIN_USERNAME must be 3-40 characters using lowercase letters, numbers, dots, underscores, or hyphens.');
  }
  const passwordError = validatePasswordStrength(password);
  if (passwordError) {
    throw new Error(`ADMIN_PASSWORD rejected: ${passwordError}`);
  }

  await Admin.create({
    username,
    password,
    name,
    email,
    role: 'superadmin',
    isActive: true,
  });
  console.log('[SEED] Initial superadmin account created successfully.');
};

const seedSampleInquiriesIfEnabled = async (config) => {
  if (!config.seedSampleData) {
    return;
  }

  const [eduCount, venturesCount, securityCount] = await Promise.all([
    EducationInquiry.countDocuments(),
    VenturesInquiry.countDocuments(),
    SecurityInquiry.countDocuments(),
  ]);

  if (eduCount === 0) {
    await EducationInquiry.insertMany([
      {
        name: 'Sample Applicant One',
        phone: '+91 8176991385',
        email: 'sample.edu1@example.com',
        interestedCollege: 'Undergraduate Degree Portal (UG)',
        message: 'Sample development inquiry for B.Tech counseling.',
        status: 'pending',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        name: 'Sample Applicant Two',
        phone: '+91 8176991385',
        email: 'sample.edu2@example.com',
        interestedCollege: 'Postgraduate Degree Academy (PG)',
        message: 'Sample development inquiry for MBA admissions.',
        status: 'contacted',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ]);
  }

  if (venturesCount === 0) {
    await VenturesInquiry.insertMany([
      {
        name: 'Sample Enterprise',
        phone: '+91 7355578289',
        city: 'Jaunpur',
        requirement: 'Solar Grid Installation - 10kW capacity',
        budget: '$5,000 - $10,000',
        message: 'Sample development inquiry for commercial rooftop setup.',
        status: 'pending',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ]);
  }

  if (securityCount === 0) {
    await SecurityInquiry.insertMany([
      {
        name: 'Sample Event Host',
        phone: '+91 8887192782',
        serviceType: 'Event Operations Security',
        location: 'Varanasi',
        requirement: 'Event perimeter team',
        duration: '1 Week',
        message: 'Sample development inquiry for corporate event security.',
        status: 'pending',
        createdAt: new Date(),
      },
    ]);
  }

  console.log('[SEED] Development sample inquiries verified.');
};

const startServer = async () => {
  const config = loadConfig(process.env);
  await connectDB(config.mongoUri);
  await seedInitialAdmin(config);
  await seedSampleInquiriesIfEnabled(config);

  const app = createApp(config);
  const server = app.listen(config.port, () => {
    console.log(`[SERVER] Shine Group API listening on port ${config.port} (${config.nodeEnv})`);
  });

  let keepAliveTimer = null;
  if (config.renderExternalUrl && config.isProd) {
    keepAliveTimer = setInterval(async () => {
      try {
        await fetch(`${config.renderExternalUrl}/health`, {
          signal: AbortSignal.timeout(5000),
        });
      } catch (err) {
        console.error('[KEEP-ALIVE ERROR]', err.message);
      }
    }, 10 * 60 * 1000);
    keepAliveTimer.unref();
  }

  const shutdown = async (signal) => {
    console.log(`[SERVER] Received ${signal}. Shutting down gracefully...`);
    if (keepAliveTimer) clearInterval(keepAliveTimer);
    server.close(async () => {
      await closeDB().catch((err) => console.error('[DATABASE CLOSE ERROR]', err.message));
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
};

if (require.main === module) {
  startServer().catch((err) => {
    console.error(`[STARTUP ERROR] ${err.message}`);
    process.exit(1);
  });
}

module.exports = { createApp, seedInitialAdmin };
