const mongoose = require('mongoose');
const {
  USERNAME_REGEX,
  sanitizeText,
  sanitizeLine,
  sanitizeEmail,
  sanitizePhone,
  validatePasswordStrength,
} = require('../utils/sanitize');

const ALLOWED_INQUIRY_TYPES = new Set(['education', 'ventures', 'security']);
const ALLOWED_BUDGETS = new Set([
  'Less than $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  'More than $25,000',
]);
const ALLOWED_DURATIONS = new Set(['1 Day', '1 Week', '1 Month', 'Indefinite']);
const ALLOWED_ROLES = new Set(['admin', 'superadmin']);

const badRequest = (res, message) => res.status(400).json({ success: false, message });

const ensureObjectBody = (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    badRequest(res, 'Request body must be a JSON object.');
    return false;
  }
  return true;
};

const validateLogin = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  const { username, password } = req.body;

  if (typeof username !== 'string' || typeof password !== 'string') {
    return badRequest(res, 'Username and password must be strings.');
  }

  const normalizedUsername = username.trim().toLowerCase();
  if (!USERNAME_REGEX.test(normalizedUsername)) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }
  if (!password || Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }

  req.validated = {
    username: normalizedUsername,
    password,
  };
  return next();
};

const validateCreateAdmin = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  const { username, password, name, email, role } = req.body;

  if (typeof username !== 'string') {
    return badRequest(res, 'Username is required.');
  }
  const normalizedUsername = username.trim().toLowerCase();
  if (!USERNAME_REGEX.test(normalizedUsername)) {
    return badRequest(
      res,
      'Username must be 3-40 characters using only lowercase letters, numbers, dots, underscores, or hyphens.'
    );
  }

  const passwordError = validatePasswordStrength(password);
  if (passwordError) {
    return badRequest(res, passwordError);
  }

  const cleanName = sanitizeLine(name === undefined ? 'Administrator' : name, 100);
  if (cleanName.length < 2) {
    return badRequest(res, 'Display name must be at least 2 characters long.');
  }

  const cleanEmail = sanitizeEmail(email, false);
  if (cleanEmail === null) {
    return badRequest(res, 'Please provide a valid email address.');
  }

  const normalizedRole = role === undefined ? 'admin' : typeof role === 'string' ? role.trim().toLowerCase() : '';
  if (!ALLOWED_ROLES.has(normalizedRole)) {
    return badRequest(res, 'Role must be either "admin" or "superadmin".');
  }

  req.validated = {
    username: normalizedUsername,
    password,
    name: cleanName,
    email: cleanEmail || undefined,
    role: normalizedRole,
  };
  return next();
};

const validateChangePassword = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  const { currentPassword, newPassword } = req.body;

  if (typeof currentPassword !== 'string' || !currentPassword || Buffer.byteLength(currentPassword, 'utf8') > 72) {
    return badRequest(res, 'Current password is required.');
  }

  const passwordError = validatePasswordStrength(newPassword);
  if (passwordError) {
    return badRequest(res, passwordError);
  }

  if (currentPassword === newPassword) {
    return badRequest(res, 'New password must be different from your current password.');
  }

  req.validated = { currentPassword, newPassword };
  return next();
};

const validateAdminStatus = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  if (typeof req.body.isActive !== 'boolean') {
    return badRequest(res, 'isActive must be a boolean value.');
  }
  req.validated = { isActive: req.body.isActive };
  return next();
};

const validateEducationInquiry = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  const name = sanitizeLine(req.body.name, 100);
  const phone = sanitizePhone(req.body.phone);
  const email = sanitizeEmail(req.body.email, true);
  const interestedCollege = sanitizeLine(req.body.interestedCollege, 150);
  const message = sanitizeText(req.body.message, 2000);

  if (name.length < 2) return badRequest(res, 'Please enter a valid full name (2-100 characters).');
  if (!phone) return badRequest(res, 'Please enter a valid phone number.');
  if (!email) return badRequest(res, 'Please enter a valid email address.');
  if (interestedCollege.length < 2) return badRequest(res, 'Please select a valid academic program.');
  if (message.length < 5) return badRequest(res, 'Message must be at least 5 characters long.');

  req.validated = { name, phone, email, interestedCollege, message };
  return next();
};

const validateVenturesInquiry = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  const name = sanitizeLine(req.body.name, 100);
  const phone = sanitizePhone(req.body.phone);
  const email = sanitizeEmail(req.body.email, false);
  const city = sanitizeLine(req.body.city, 120);
  const requirement = sanitizeLine(req.body.requirement, 200);
  const budget = sanitizeLine(req.body.budget, 80);
  const message = sanitizeText(req.body.message, 2000);

  if (name.length < 2) return badRequest(res, 'Please enter a valid full name (2-100 characters).');
  if (!phone) return badRequest(res, 'Please enter a valid phone number.');
  if (email === null) return badRequest(res, 'Please enter a valid email address.');
  if (city.length < 2) return badRequest(res, 'Please enter a valid city or site location.');
  if (requirement.length < 2) return badRequest(res, 'Please specify your solar requirement.');
  if (!ALLOWED_BUDGETS.has(budget)) return badRequest(res, 'Please select a valid budget range.');
  if (message.length < 5) return badRequest(res, 'Message must be at least 5 characters long.');

  req.validated = {
    name,
    phone,
    email: email || undefined,
    city,
    requirement,
    budget,
    message,
  };
  return next();
};

const validateSecurityInquiry = (req, res, next) => {
  if (!ensureObjectBody(req, res)) return;
  const name = sanitizeLine(req.body.name, 100);
  const phone = sanitizePhone(req.body.phone);
  const email = sanitizeEmail(req.body.email, false);
  const serviceType = sanitizeLine(req.body.serviceType, 150);
  const location = sanitizeLine(req.body.location, 150);
  const requirement = sanitizeLine(req.body.requirement || serviceType, 200);
  const duration = sanitizeLine(req.body.duration, 80);
  const message = sanitizeText(req.body.message, 2000);

  if (name.length < 2) return badRequest(res, 'Please enter a valid client or entity name.');
  if (!phone) return badRequest(res, 'Please enter a valid phone number.');
  if (email === null) return badRequest(res, 'Please enter a valid email address.');
  if (serviceType.length < 2) return badRequest(res, 'Please specify a valid security service.');
  if (location.length < 2) return badRequest(res, 'Please enter a valid deployment location.');
  if (requirement.length < 2) return badRequest(res, 'Please specify your security requirement.');
  if (!ALLOWED_DURATIONS.has(duration)) return badRequest(res, 'Please select a valid operation duration.');
  if (message.length < 5) return badRequest(res, 'Message must be at least 5 characters long.');

  req.validated = {
    name,
    phone,
    email: email || undefined,
    serviceType,
    location,
    requirement,
    duration,
    message,
  };
  return next();
};

const validateInquiryParams = (req, res, next) => {
  const { type, id } = req.params;
  if (!ALLOWED_INQUIRY_TYPES.has(type)) {
    return badRequest(res, 'Invalid inquiry category type.');
  }
  if (!mongoose.isValidObjectId(id)) {
    return badRequest(res, 'Invalid inquiry identifier.');
  }
  return next();
};

const validateObjectIdParam = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return badRequest(res, 'Invalid resource identifier.');
  }
  return next();
};

module.exports = {
  ALLOWED_INQUIRY_TYPES,
  ALLOWED_BUDGETS,
  ALLOWED_DURATIONS,
  ALLOWED_ROLES,
  validateLogin,
  validateCreateAdmin,
  validateChangePassword,
  validateAdminStatus,
  validateEducationInquiry,
  validateVenturesInquiry,
  validateSecurityInquiry,
  validateInquiryParams,
  validateObjectIdParam,
};
