const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const { BCRYPT_ROUNDS } = require('../models/Admin');

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutes

let dummyHashPromise = null;
const getDummyHash = () => {
  if (!dummyHashPromise) {
    dummyHashPromise = bcrypt.hash(crypto.randomBytes(24).toString('hex'), BCRYPT_ROUNDS);
  }
  return dummyHashPromise;
};

const formatAdminPublic = (admin) => ({
  id: admin._id,
  username: admin.username,
  name: admin.name,
  email: admin.email || null,
  role: admin.role,
  isActive: admin.isActive,
  lastLoginAt: admin.lastLoginAt || null,
  createdAt: admin.createdAt,
  createdBy: admin.createdBy || null,
});

const createAuthController = (config) => {
  const buildCookieOptions = () => {
    const opts = {
      httpOnly: true,
      secure: config.cookieSecure,
      sameSite: config.cookieSameSite,
      path: '/',
    };
    if (config.cookieDomain) {
      opts.domain = config.cookieDomain;
    }
    return opts;
  };

  const signToken = (admin) =>
    jwt.sign(
      {
        sub: admin._id.toString(),
        role: admin.role,
        tv: admin.tokenVersion,
        jti: crypto.randomUUID(),
      },
      config.jwtSecret,
      {
        algorithm: 'HS256',
        issuer: config.jwtIssuer,
        audience: config.jwtAudience,
        expiresIn: config.jwtExpiresIn,
      }
    );

  const attachAuthCookie = (res, admin) => {
    const token = signToken(admin);
    res.cookie(config.cookieName, token, {
      ...buildCookieOptions(),
      maxAge: config.cookieMaxAgeMs,
    });
    return token;
  };

  const clearAuthCookie = (res) => {
    res.clearCookie(config.cookieName, buildCookieOptions());
  };

  // @desc    Authenticate admin & issue HttpOnly JWT cookie
  // @route   POST /api/auth/login
  // @access  Public (rate-limited)
  const loginAdmin = async (req, res, next) => {
    try {
      const { username, password } = req.validated;

      const admin = await Admin.findOne({ username }).select('+password +failedLoginAttempts +lockUntil');

      if (!admin) {
        // Equalize timing to mitigate username enumeration
        await bcrypt.compare(password, await getDummyHash());
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }

      if (!admin.isActive) {
        await bcrypt.compare(password, await getDummyHash());
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }

      if (admin.isLocked()) {
        return res.status(429).json({
          success: false,
          message: 'Account temporarily locked due to repeated failed attempts. Please try again later.',
        });
      }

      const isMatch = await admin.matchPassword(password);
      if (!isMatch) {
        admin.failedLoginAttempts = (admin.failedLoginAttempts || 0) + 1;
        if (admin.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
          admin.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
          admin.failedLoginAttempts = 0;
        }
        await admin.save();
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }

      admin.failedLoginAttempts = 0;
      admin.lockUntil = null;
      admin.lastLoginAt = new Date();
      await admin.save();

      attachAuthCookie(res, admin);

      return res.json({
        success: true,
        admin: formatAdminPublic(admin),
      });
    } catch (error) {
      return next(error);
    }
  };

  // @desc    Sign out current admin session
  // @route   POST /api/auth/logout
  // @access  Public (clears cookie; CSRF-guarded)
  const logoutAdmin = (_req, res) => {
    clearAuthCookie(res);
    return res.json({
      success: true,
      message: 'Signed out successfully.',
    });
  };

  // @desc    Revoke all active sessions for the current admin
  // @route   POST /api/auth/logout-all
  // @access  Private (Admin / Superadmin)
  const logoutAllSessions = async (req, res, next) => {
    try {
      await Admin.findByIdAndUpdate(req.admin._id, { $inc: { tokenVersion: 1 } });
      clearAuthCookie(res);
      return res.json({
        success: true,
        message: 'All active sessions have been revoked.',
      });
    } catch (error) {
      return next(error);
    }
  };

  // @desc    Get current authenticated admin profile
  // @route   GET /api/auth/profile
  // @access  Private (Admin / Superadmin)
  const getAdminProfile = async (req, res) => {
    return res.json({
      success: true,
      admin: formatAdminPublic(req.admin),
    });
  };

  // @desc    Change own password and revoke other active sessions
  // @route   PUT /api/auth/change-password
  // @access  Private (Admin / Superadmin)
  const changePassword = async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.validated;

      const admin = await Admin.findById(req.admin._id).select('+password');
      if (!admin || !admin.isActive) {
        return res.status(401).json({ success: false, message: 'Authentication required.' });
      }

      const isMatch = await admin.matchPassword(currentPassword);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect.' });
      }

      admin.password = newPassword;
      admin.tokenVersion = (admin.tokenVersion || 0) + 1;
      await admin.save();

      // Re-issue fresh cookie for the current device; old tokens are now invalid
      attachAuthCookie(res, admin);

      return res.json({
        success: true,
        message: 'Password updated successfully. Other active sessions have been signed out.',
      });
    } catch (error) {
      return next(error);
    }
  };

  // @desc    Create a new admin account (admins create admin; only superadmin creates superadmin)
  // @route   POST /api/auth/admins
  // @access  Private (Admin / Superadmin)
  const createAdmin = async (req, res, next) => {
    try {
      const { username, password, name, email, role } = req.validated;

      if (role === 'superadmin' && req.admin.role !== 'superadmin') {
        return res.status(403).json({
          success: false,
          message: 'Forbidden: only a superadmin can create another superadmin account.',
        });
      }

      const existing = await Admin.findOne({ username }).select('_id').lean();
      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'An administrator account with that username already exists.',
        });
      }

      const newAdmin = await Admin.create({
        username,
        password,
        name,
        email,
        role,
        isActive: true,
        createdBy: req.admin._id,
      });

      return res.status(201).json({
        success: true,
        message: `Administrator account (${newAdmin.role}) created successfully.`,
        admin: formatAdminPublic(newAdmin),
      });
    } catch (error) {
      return next(error);
    }
  };

  // @desc    List administrator accounts (non-sensitive fields only)
  // @route   GET /api/auth/admins
  // @access  Private (Admin / Superadmin)
  const listAdmins = async (_req, res, next) => {
    try {
      const admins = await Admin.find()
        .select('_id username name email role isActive lastLoginAt createdBy createdAt')
        .populate('createdBy', 'username name')
        .sort({ createdAt: -1 })
        .lean();

      return res.json({
        success: true,
        data: admins.map(formatAdminPublic),
      });
    } catch (error) {
      return next(error);
    }
  };

  // @desc    Enable or disable an administrator account
  // @route   PATCH /api/auth/admins/:id/status
  // @access  Private (Superadmin only)
  const updateAdminStatus = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { isActive } = req.validated;

      if (id === req.admin._id.toString()) {
        return res.status(400).json({
          success: false,
          message: 'You cannot change the active status of your own account.',
        });
      }

      const target = await Admin.findById(id);
      if (!target) {
        return res.status(404).json({ success: false, message: 'Administrator account not found.' });
      }

      if (!isActive && target.role === 'superadmin' && target.isActive) {
        const activeSuperAdmins = await Admin.countDocuments({ role: 'superadmin', isActive: true });
        if (activeSuperAdmins <= 1) {
          return res.status(400).json({
            success: false,
            message: 'Cannot deactivate the last active superadmin account.',
          });
        }
      }

      target.isActive = isActive;
      if (!isActive) {
        target.tokenVersion = (target.tokenVersion || 0) + 1;
      }
      await target.save();

      return res.json({
        success: true,
        message: `Administrator account ${isActive ? 'activated' : 'deactivated'} successfully.`,
        admin: formatAdminPublic(target),
      });
    } catch (error) {
      return next(error);
    }
  };

  // @desc    Delete an administrator account
  // @route   DELETE /api/auth/admins/:id
  // @access  Private (Superadmin only)
  const deleteAdmin = async (req, res, next) => {
    try {
      const { id } = req.params;

      if (id === req.admin._id.toString()) {
        return res.status(400).json({
          success: false,
          message: 'You cannot delete your own account.',
        });
      }

      const target = await Admin.findById(id);
      if (!target) {
        return res.status(404).json({ success: false, message: 'Administrator account not found.' });
      }

      if (target.role === 'superadmin' && target.isActive) {
        const activeSuperAdmins = await Admin.countDocuments({ role: 'superadmin', isActive: true });
        if (activeSuperAdmins <= 1) {
          return res.status(400).json({
            success: false,
            message: 'Cannot delete the last active superadmin account.',
          });
        }
      }

      await Admin.findByIdAndDelete(id);

      return res.json({
        success: true,
        message: 'Administrator account deleted successfully.',
      });
    } catch (error) {
      return next(error);
    }
  };

  return {
    loginAdmin,
    logoutAdmin,
    logoutAllSessions,
    getAdminProfile,
    changePassword,
    createAdmin,
    listAdmins,
    updateAdminStatus,
    deleteAdmin,
  };
};

module.exports = { createAuthController, MAX_FAILED_ATTEMPTS, LOCK_DURATION_MS };
