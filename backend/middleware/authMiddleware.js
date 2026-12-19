const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const extractToken = (req, cookieName) => {
  if (req.cookies && typeof req.cookies[cookieName] === 'string' && req.cookies[cookieName].trim()) {
    return req.cookies[cookieName].trim();
  }

  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const parts = authHeader.split(' ');
    if (parts.length === 2 && parts[1].trim()) {
      return parts[1].trim();
    }
  }

  return null;
};

const createAuthMiddleware = (config) => {
  const protect = async (req, res, next) => {
    const token = extractToken(req, config.cookieName);
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    try {
      const decoded = jwt.verify(token, config.jwtSecret, {
        algorithms: ['HS256'],
        issuer: config.jwtIssuer,
        audience: config.jwtAudience,
      });

      if (!decoded || typeof decoded !== 'object' || !mongoose.isValidObjectId(decoded.sub)) {
        return res.status(401).json({ success: false, message: 'Invalid session token.' });
      }

      const admin = await Admin.findById(decoded.sub).select('-password');
      if (!admin || !admin.isActive) {
        return res.status(401).json({ success: false, message: 'Authentication required.' });
      }

      if (typeof decoded.tv !== 'number' || decoded.tv !== admin.tokenVersion) {
        return res.status(401).json({ success: false, message: 'Session has been revoked. Please sign in again.' });
      }

      req.admin = admin;
      return next();
    } catch {
      return res.status(401).json({ success: false, message: 'Invalid or expired session token.' });
    }
  };

  const authorize = (...allowedRoles) => {
    const allowedSet = new Set(allowedRoles);
    return (req, res, next) => {
      if (!req.admin || !allowedSet.has(req.admin.role)) {
        return res.status(403).json({
          success: false,
          message: 'Forbidden: insufficient permissions for this action.',
        });
      }
      return next();
    };
  };

  return { protect, authorize };
};

module.exports = { createAuthMiddleware, extractToken };
