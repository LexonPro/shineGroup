const mongoose = require('mongoose');
const { EMAIL_REGEX } = require('../utils/sanitize');

const VenturesInquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 25,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: EMAIL_REGEX,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    requirement: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    budget: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['pending', 'contacted'],
      default: 'pending',
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

VenturesInquirySchema.index({ createdAt: -1 });
VenturesInquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('VenturesInquiry', VenturesInquirySchema);
