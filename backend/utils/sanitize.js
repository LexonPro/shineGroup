const USERNAME_REGEX = /^[a-z0-9._-]{3,40}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,25}$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAG_REGEX = /<[^>]*>/g;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Strip control characters, null bytes, and HTML angle-bracket markup as defense-in-depth
 * against stored XSS and log/header injection.
 */
const sanitizeText = (value, maxLength = 500) => {
  if (typeof value !== 'string') return '';
  return value
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(HTML_TAG_REGEX, '')
    .replace(/[<>]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength);
};

/**
 * Single-line sanitized text (collapses newlines and repeated whitespace).
 */
const sanitizeLine = (value, maxLength = 150) => {
  return sanitizeText(value, maxLength).replace(/\s+/g, ' ').trim();
};

/**
 * Normalize and validate an email string. Returns empty string if optional & blank,
 * or null if invalid.
 */
const sanitizeEmail = (value, required = true) => {
  if (value === undefined || value === null || value === '') {
    return required ? null : '';
  }
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(CONTROL_CHARS_REGEX, '').trim().toLowerCase();
  if (!cleaned) return required ? null : '';
  if (cleaned.length > 254 || !EMAIL_REGEX.test(cleaned)) return null;
  return cleaned;
};

/**
 * Validate and sanitize phone number strings.
 */
const sanitizePhone = (value) => {
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(CONTROL_CHARS_REGEX, '').replace(/\s+/g, ' ').trim();
  const digitsOnly = cleaned.replace(/\D/g, '');
  if (!PHONE_REGEX.test(cleaned) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    return null;
  }
  return cleaned;
};

/**
 * Validate strong password policy:
 * - 12 to 72 UTF-8 bytes (72 prevents bcrypt silent truncation & CPU DoS)
 * - Contains uppercase, lowercase, digit, and special character
 */
const validatePasswordStrength = (password) => {
  if (typeof password !== 'string') {
    return 'Password must be a string.';
  }
  if (password.length < 12) {
    return 'Password must be at least 12 characters long.';
  }
  if (Buffer.byteLength(password, 'utf8') > 72) {
    return 'Password must not exceed 72 bytes.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!/\d/.test(password)) {
    return 'Password must include at least one number.';
  }
  if (!/[^a-zA-Z0-9\s]/.test(password)) {
    return 'Password must include at least one special character.';
  }
  return null;
};

/**
 * Deeply remove MongoDB operator keys (starting with '$' or containing '.') and
 * prototype-pollution keys from untrusted request objects in place.
 */
const stripDangerousKeys = (target, depth = 0) => {
  if (!target || typeof target !== 'object' || depth > 10) {
    return target;
  }

  if (Array.isArray(target)) {
    for (let i = 0; i < target.length; i += 1) {
      stripDangerousKeys(target[i], depth + 1);
    }
    return target;
  }

  for (const key of Object.keys(target)) {
    if (key.startsWith('$') || key.includes('.') || FORBIDDEN_KEYS.has(key)) {
      delete target[key];
      continue;
    }
    const val = target[key];
    if (val && typeof val === 'object') {
      stripDangerousKeys(val, depth + 1);
    }
  }

  return target;
};

module.exports = {
  USERNAME_REGEX,
  EMAIL_REGEX,
  PHONE_REGEX,
  sanitizeText,
  sanitizeLine,
  sanitizeEmail,
  sanitizePhone,
  validatePasswordStrength,
  stripDangerousKeys,
};
