const express = require('express');
const router = express.Router();
const { loginAdmin, getAdminProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', loginAdmin);
router.get('/profile', protect, getAdminProfile);

// Public fail-safe endpoint to force-reset and heal admin credentials
router.get('/reset', async (req, res) => {
  try {
    const Admin = require('../models/Admin');
    const username = process.env.ADMIN_USERNAME || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    
    // Purge any corrupted old accounts
    await Admin.deleteOne({ username });
    
    // Create clean new account (hashes exactly once)
    await Admin.create({ username, password });
    
    res.json({
      success: true,
      message: `Admin account successfully reset! Credentials: Username: "${username}" | Password: "${password}"`
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
