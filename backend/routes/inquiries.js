const express = require('express');
const router = express.Router();
const {
  createEducationInquiry,
  createVenturesInquiry,
  createSecurityInquiry,
  getAllInquiries,
  markAsContacted,
  deleteInquiry
} = require('../controllers/inquiryController');
const { protect } = require('../middleware/authMiddleware');

// Public endpoints to submit inquiries
router.post('/education', createEducationInquiry);
router.post('/ventures', createVenturesInquiry);
router.post('/security', createSecurityInquiry);

// Secure endpoints for admin controls
router.get('/', protect, getAllInquiries);
router.put('/:type/:id/contacted', protect, markAsContacted);
router.delete('/:type/:id', protect, deleteInquiry);

module.exports = router;
