const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
      maxlength: [100, 'Email cannot exceed 100 characters'],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[\+\d\s\-\(\)]{7,20}$/, 'Please provide a valid phone number'],
      default: null,
    },
    service: {
      type: String,
      required: [true, 'Please select a service'],
      enum: {
        values: ['Wedding Planning', 'Corporate Events', 'Birthday Events', 'Private Party', 'Stage Show / Concert', 'Photography & Videography', 'Other'],
        message: '{VALUE} is not a valid service option',
      },
    },
    eventDate: {
      type: Date,
      default: null,
    },
    guestCount: {
      type: Number,
      min: [1, 'Guest count must be at least 1'],
      max: [10000, 'Guest count seems too high — please verify'],
      default: null,
    },
    budget: {
      type: String,
      enum: ['Under ₹2L', '₹2L – ₹5L', '₹5L – ₹10L', '₹10L – ₹20L', 'Above ₹20L', 'To be discussed'],
      default: null,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    status: {
      type: String,
      enum: {
        values: ['New', 'In Progress', 'Resolved', 'Spam'],
        message: 'Invalid status value',
      },
      default: 'New',
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Admin notes cannot exceed 1000 characters'],
      default: null,
      select: false,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    ipAddress: {
      type: String,
      default: null,
      select: false,
    },
    source: {
      type: String,
      default: 'website',
      maxlength: [100, 'Source cannot exceed 100 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

enquirySchema.statics.getUnreadCount = async function () {
  return await this.countDocuments({ isRead: false, status: { $ne: 'Spam' } });
};

enquirySchema.statics.getStatusSummary = async function () {
  return await this.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);
};

enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ isRead: 1 });
enquirySchema.index({ email: 1 });
enquirySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Enquiry', enquirySchema);
