const { rateLimit } = require('express-rate-limit');

const buildLimiter = ({ windowMs, limit, message, skipSuccessfulRequests = false }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        message,
      });
    },
  });

const createRateLimiters = () => ({
  globalApiLimiter: buildLimiter({
    windowMs: 15 * 60 * 1000,
    limit: 120,
    message: 'Too many requests from this IP. Please try again later.',
  }),
  loginLimiter: buildLimiter({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: 'Too many failed login attempts. Please wait 15 minutes and try again.',
  }),
  inquiryLimiter: buildLimiter({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: 'Too many inquiry submissions from this IP. Please try again later.',
  }),
  adminMutationLimiter: buildLimiter({
    windowMs: 15 * 60 * 1000,
    limit: 40,
    message: 'Too many administrative changes. Please try again shortly.',
  }),
});

module.exports = { createRateLimiters };
