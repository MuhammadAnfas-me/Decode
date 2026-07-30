const mongoose = require('mongoose');

const VALID_ICONS = [
  'Heart', 'Gift', 'Building2', 'Mic2', 'GlassWater',
  'Camera', 'Music', 'Star', 'Sparkles', 'Calendar',
  'Users', 'Award', 'Flower', 'Zap', 'Globe',
];

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [60, 'Title cannot exceed 60 characters'],
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [200, 'Description cannot exceed 200 characters'],
    },
    icon: {
      type: String,
      required: [true, 'Icon identifier is required'],
      enum: {
        values: VALID_ICONS,
        message: '{VALUE} is not a valid icon identifier',
      },
      default: 'Star',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      required: [true, 'Display order is required'],
      default: 0,
      min: [0, 'Display order cannot be negative'],
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

serviceSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('Service', serviceSchema);
