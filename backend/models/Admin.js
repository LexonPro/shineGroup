const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { USERNAME_REGEX, EMAIL_REGEX } = require('../utils/sanitize');

const BCRYPT_ROUNDS = 12;

const AdminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 40,
      match: USERNAME_REGEX,
    },
    name: {
      type: String,
      trim: true,
      maxlength: 100,
      default: 'Administrator',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: EMAIL_REGEX,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ['superadmin', 'admin'],
      default: 'admin',
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    tokenVersion: {
      type: Number,
      default: 0,
    },
    failedLoginAttempts: {
      type: Number,
      default: 0,
      select: false,
    },
    lockUntil: {
      type: Date,
      default: null,
      select: false,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.password;
        delete ret.failedLoginAttempts;
        delete ret.lockUntil;
        delete ret.__v;
        return ret;
      },
    },
  }
);

AdminSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  if (typeof enteredPassword !== 'string' || !this.password) {
    return false;
  }
  return bcrypt.compare(enteredPassword, this.password);
};

AdminSchema.methods.isLocked = function isLocked() {
  return Boolean(this.lockUntil && this.lockUntil.getTime() > Date.now());
};

AdminSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) {
    return;
  }
  const salt = await bcrypt.genSalt(BCRYPT_ROUNDS);
  this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('Admin', AdminSchema);
module.exports.BCRYPT_ROUNDS = BCRYPT_ROUNDS;
