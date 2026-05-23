const mongoose = require('mongoose');

const EducationInquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  interestedCollege: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'contacted'],
    default: 'pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('EducationInquiry', EducationInquirySchema);
