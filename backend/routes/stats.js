const express = require('express');
const { getDashboardStats } = require('../controllers/statsController');
const { noCacheNoIndex } = require('../middleware/securityMiddleware');

const createStatsRouter = ({ authMiddleware }) => {
  const router = express.Router();
  const { protect, authorize } = authMiddleware;

  router.get('/dashboard', noCacheNoIndex, protect, authorize('superadmin', 'admin'), getDashboardStats);

  return router;
};

module.exports = { createStatsRouter };
