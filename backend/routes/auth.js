const express = require('express');
const { createAuthController } = require('../controllers/authController');
const {
  validateLogin,
  validateCreateAdmin,
  validateChangePassword,
  validateAdminStatus,
  validateObjectIdParam,
} = require('../middleware/validate');
const { noCacheNoIndex } = require('../middleware/securityMiddleware');

const createAuthRouter = ({ config, authMiddleware, rateLimiters }) => {
  const router = express.Router();
  const { protect, authorize } = authMiddleware;
  const controller = createAuthController(config);

  router.use(noCacheNoIndex);

  // Public auth endpoints (strictly rate-limited)
  router.post('/login', rateLimiters.loginLimiter, validateLogin, controller.loginAdmin);
  router.post('/logout', controller.logoutAdmin);

  // Authenticated admin/superadmin endpoints
  router.post('/logout-all', protect, authorize('superadmin', 'admin'), controller.logoutAllSessions);
  router.get('/profile', protect, authorize('superadmin', 'admin'), controller.getAdminProfile);
  router.put(
    '/change-password',
    protect,
    authorize('superadmin', 'admin'),
    rateLimiters.adminMutationLimiter,
    validateChangePassword,
    controller.changePassword
  );

  // Admin account management (RBAC: admin can create admin; only superadmin can create superadmin / deactivate / delete)
  router.get('/admins', protect, authorize('superadmin', 'admin'), controller.listAdmins);
  router.post(
    '/admins',
    protect,
    authorize('superadmin', 'admin'),
    rateLimiters.adminMutationLimiter,
    validateCreateAdmin,
    controller.createAdmin
  );
  router.patch(
    '/admins/:id/status',
    protect,
    authorize('superadmin'),
    rateLimiters.adminMutationLimiter,
    validateObjectIdParam,
    validateAdminStatus,
    controller.updateAdminStatus
  );
  router.delete(
    '/admins/:id',
    protect,
    authorize('superadmin'),
    rateLimiters.adminMutationLimiter,
    validateObjectIdParam,
    controller.deleteAdmin
  );

  return router;
};

module.exports = { createAuthRouter };
