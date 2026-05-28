const EducationInquiry = require('../models/EducationInquiry');
const VenturesInquiry = require('../models/VenturesInquiry');
const SecurityInquiry = require('../models/SecurityInquiry');

// --- PUBLIC INTAKE CONTROLLERS ---

// @desc    Submit Education Inquiry
// @route   POST /api/inquiries/education
// @access  Public
const createEducationInquiry = async (req, res) => {
  const { name, phone, email, interestedCollege, message } = req.body;

  try {
    if (!name || !phone || !email || !interestedCollege || !message) {
      return res.status(400).json({ success: false, message: 'All form fields are required' });
    }

    const inquiry = await EducationInquiry.create({
      name,
      phone,
      email,
      interestedCollege,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Education Inquiry submitted successfully',
      data: inquiry
    });
  } catch (error) {
    console.error('[EDU SUBMIT ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to submit inquiry. Please try again.' });
  }
};

// @desc    Submit Ventures Inquiry
// @route   POST /api/inquiries/ventures
// @access  Public
const createVenturesInquiry = async (req, res) => {
  const { name, phone, email, city, requirement, budget, message } = req.body;

  try {
    if (!name || !phone || !city || !requirement || !budget || !message) {
      return res.status(400).json({ success: false, message: 'All form fields are required' });
    }

    const inquiry = await VenturesInquiry.create({
      name,
      phone,
      email,
      city,
      requirement,
      budget,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Ventures solar inquiry submitted successfully',
      data: inquiry
    });
  } catch (error) {
    console.error('[VENTURES SUBMIT ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to submit inquiry. Please try again.' });
  }
};

// @desc    Submit Security Inquiry
// @route   POST /api/inquiries/security
// @access  Public
const createSecurityInquiry = async (req, res) => {
  const { name, phone, email, serviceType, location, requirement, duration, message } = req.body;

  try {
    if (!name || !phone || !serviceType || !location || !requirement || !duration || !message) {
      return res.status(400).json({ success: false, message: 'All form fields are required' });
    }

    const inquiry = await SecurityInquiry.create({
      name,
      phone,
      email,
      serviceType,
      location,
      requirement,
      duration,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Security Service inquiry submitted successfully',
      data: inquiry
    });
  } catch (error) {
    console.error('[SECURITY SUBMIT ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to submit inquiry. Please try again.' });
  }
};

// --- ADMIN SECURE CONTROLLERS ---

// @desc    Get all inquiries of all types
// @route   GET /api/inquiries
// @access  Private (Admin Only)
const getAllInquiries = async (req, res) => {
  try {
    const education = await EducationInquiry.find().sort({ createdAt: -1 });
    const ventures = await VenturesInquiry.find().sort({ createdAt: -1 });
    const security = await SecurityInquiry.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        education,
        ventures,
        security
      }
    });
  } catch (error) {
    console.error('[GET ALL ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to fetch inquiries' });
  }
};

// @desc    Update inquiry status to contacted
// @route   PUT /api/inquiries/:type/:id/contacted
// @access  Private (Admin Only)
const markAsContacted = async (req, res) => {
  const { type, id } = req.params;

  try {
    let inquiry;
    if (type === 'education') {
      inquiry = await EducationInquiry.findByIdAndUpdate(id, { status: 'contacted' }, { new: true });
    } else if (type === 'ventures') {
      inquiry = await VenturesInquiry.findByIdAndUpdate(id, { status: 'contacted' }, { new: true });
    } else if (type === 'security') {
      inquiry = await SecurityInquiry.findByIdAndUpdate(id, { status: 'contacted' }, { new: true });
    } else {
      return res.status(400).json({ success: false, message: 'Invalid inquiry category type' });
    }

    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry item not found' });
    }

    res.json({
      success: true,
      message: 'Inquiry marked as contacted successfully',
      data: inquiry
    });
  } catch (error) {
    console.error('[MARK CONTACTED ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
};

// @desc    Delete an inquiry
// @route   DELETE /api/inquiries/:type/:id
// @access  Private (Admin Only)
const deleteInquiry = async (req, res) => {
  const { type, id } = req.params;

  try {
    let inquiry;
    if (type === 'education') {
      inquiry = await EducationInquiry.findByIdAndDelete(id);
    } else if (type === 'ventures') {
      inquiry = await VenturesInquiry.findByIdAndDelete(id);
    } else if (type === 'security') {
      inquiry = await SecurityInquiry.findByIdAndDelete(id);
    } else {
      return res.status(400).json({ success: false, message: 'Invalid inquiry category type' });
    }

    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry item not found' });
    }

    res.json({
      success: true,
      message: 'Inquiry deleted successfully'
    });
  } catch (error) {
    console.error('[DELETE ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to delete inquiry' });
  }
};

module.exports = {
  createEducationInquiry,
  createVenturesInquiry,
  createSecurityInquiry,
  getAllInquiries,
  markAsContacted,
  deleteInquiry
};
