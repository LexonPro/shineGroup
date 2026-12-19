const EducationInquiry = require('../models/EducationInquiry');
const VenturesInquiry = require('../models/VenturesInquiry');
const SecurityInquiry = require('../models/SecurityInquiry');

const MODEL_BY_TYPE = new Map([
  ['education', EducationInquiry],
  ['ventures', VenturesInquiry],
  ['security', SecurityInquiry],
]);

const DEFAULT_PAGE_LIMIT = 100;
const MAX_PAGE_LIMIT = 200;

const parsePagination = (query) => {
  const rawPage = Number(query.page);
  const rawLimit = Number(query.limit);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const limit =
    Number.isInteger(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, MAX_PAGE_LIMIT) : DEFAULT_PAGE_LIMIT;
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

// --- PUBLIC INTAKE CONTROLLERS ---

// @desc    Submit Education Inquiry
// @route   POST /api/inquiries/education
// @access  Public (rate-limited, validated)
const createEducationInquiry = async (req, res, next) => {
  try {
    const inquiry = await EducationInquiry.create(req.validated);
    return res.status(201).json({
      success: true,
      message: 'Education inquiry submitted successfully.',
      data: {
        id: inquiry._id,
        submittedAt: inquiry.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Submit Ventures Inquiry
// @route   POST /api/inquiries/ventures
// @access  Public (rate-limited, validated)
const createVenturesInquiry = async (req, res, next) => {
  try {
    const inquiry = await VenturesInquiry.create(req.validated);
    return res.status(201).json({
      success: true,
      message: 'Ventures solar inquiry submitted successfully.',
      data: {
        id: inquiry._id,
        submittedAt: inquiry.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Submit Security Inquiry
// @route   POST /api/inquiries/security
// @access  Public (rate-limited, validated)
const createSecurityInquiry = async (req, res, next) => {
  try {
    const inquiry = await SecurityInquiry.create(req.validated);
    return res.status(201).json({
      success: true,
      message: 'Security service inquiry submitted successfully.',
      data: {
        id: inquiry._id,
        submittedAt: inquiry.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// --- ADMIN SECURE CONTROLLERS ---

// @desc    Get paginated inquiries across all divisions
// @route   GET /api/inquiries
// @access  Private (Admin / Superadmin)
const getAllInquiries = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);

    const [education, ventures, security, eduTotal, venturesTotal, securityTotal] = await Promise.all([
      EducationInquiry.find().select('-__v').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      VenturesInquiry.find().select('-__v').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      SecurityInquiry.find().select('-__v').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      EducationInquiry.countDocuments(),
      VenturesInquiry.countDocuments(),
      SecurityInquiry.countDocuments(),
    ]);

    return res.json({
      success: true,
      data: {
        education,
        ventures,
        security,
      },
      pagination: {
        page,
        limit,
        totals: {
          education: eduTotal,
          ventures: venturesTotal,
          security: securityTotal,
        },
        hasMore: {
          education: skip + education.length < eduTotal,
          ventures: skip + ventures.length < venturesTotal,
          security: skip + security.length < securityTotal,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update inquiry status to contacted
// @route   PUT /api/inquiries/:type/:id/contacted
// @access  Private (Admin / Superadmin)
const markAsContacted = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const Model = MODEL_BY_TYPE.get(type);

    const inquiry = await Model.findByIdAndUpdate(
      id,
      { $set: { status: 'contacted' } },
      { returnDocument: 'after', runValidators: true, projection: '-__v' }
    ).lean();

    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry item not found.' });
    }

    return res.json({
      success: true,
      message: 'Inquiry marked as contacted successfully.',
      data: inquiry,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete an inquiry
// @route   DELETE /api/inquiries/:type/:id
// @access  Private (Admin / Superadmin)
const deleteInquiry = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const Model = MODEL_BY_TYPE.get(type);

    const inquiry = await Model.findByIdAndDelete(id).select('_id status').lean();
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry item not found.' });
    }

    return res.json({
      success: true,
      message: 'Inquiry deleted successfully.',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createEducationInquiry,
  createVenturesInquiry,
  createSecurityInquiry,
  getAllInquiries,
  markAsContacted,
  deleteInquiry,
};
