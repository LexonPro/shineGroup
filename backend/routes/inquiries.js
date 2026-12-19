const express = require('express');
const {
  createEducationInquiry,
  createVenturesInquiry,
  createSecurityInquiry,
  getAllInquiries,
  markAsContacted,
  deleteInquiry,
} = require('../controllers/inquiryController');
const {
  validateEducationInquiry,
  validateVenturesInquiry,
  validateSecurityInquiry,
  validateInquiryParams,
} = require('../middleware/validate');
const { noCacheNoIndex } = require('../middleware/securityMiddleware');

const createInquiriesRouter = ({ authMiddleware, rateLimiters }) => {
  const router = express.Router();
  const { protect, authorize } = authMiddleware;

  // Public intake endpoints (open to public without auth, protected by rate limits + validation)
  router.post('/education', rateLimiters.inquiryLimiter, validateEducationInquiry, createEducationInquiry);
  router.post('/ventures', rateLimiters.inquiryLimiter, validateVenturesInquiry, createVenturesInquiry);
  router.post('/security', rateLimiters.inquiryLimiter, validateSecurityInquiry, createSecurityInquiry);

  // Admin-only management endpoints
  router.get('/', noCacheNoIndex, protect, authorize('superadmin', 'admin'), getAllInquiries);
  router.put(
    '/:type/:id/contacted',
    noCacheNoIndex,
    protect,
    authorize('superadmin', 'admin'),
    rateLimiters.adminMutationLimiter,
    validateInquiryParams,
    markAsContacted
  );
  router.delete(
    '/:type/:id',
    noCacheNoIndex,
    protect,
    authorize('superadmin', 'admin'),
    rateLimiters.adminMutationLimiter,
    validateInquiryParams,
    deleteInquiry
  );

  return router;
};

module.exports = { createInquiriesRouter };
