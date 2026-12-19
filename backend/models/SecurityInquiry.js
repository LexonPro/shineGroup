const mongoose = require('mongoose');
const { EMAIL_REGEX } = require('../utils/sanitize');

const SecurityInquirySchema = new mongoose.Schema(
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
    serviceType: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    requirement: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    duration: {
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

SecurityInquirySchema.index({ createdAt: -1 });
SecurityInquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('SecurityInquiry', SecurityInquirySchema);
