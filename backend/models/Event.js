const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Wedding', 'Corporate', 'Birthday', 'Private Party', 'Stage Show', 'Concert', 'Other'],
        message: '{VALUE} is not a valid category',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [150, 'Location cannot exceed 150 characters'],
    },
    venue: {
      type: String,
      trim: true,
      maxlength: [100, 'Venue name cannot exceed 100 characters'],
      default: null,
    },
    date: {
      type: Date,
      default: null,
      validate: {
        validator: function (v) {
          if (this.isUpcoming && !v) return false;
          return true;
        },
        message: 'Date is required for upcoming events',
      },
    },
    isUpcoming: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String,
      required: [true, 'Primary event image is required'],
      validate: {
        validator: (v) => /^https?:\/\/.+/.test(v),
        message: 'Image must be a valid URL',
      },
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 20,
        message: 'Cannot have more than 20 gallery images per event',
      },
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: null,
    },
    clientName: {
      type: String,
      trim: true,
      maxlength: [100, 'Client name cannot exceed 100 characters'],
      default: null,
    },
    displayOrder: {
      type: Number,
      default: 0,
      min: [0, 'Display order cannot be negative'],
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: 'Cannot have more than 10 tags per event',
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true, versionKey: false },
    toObject: { virtuals: true },
  }
);

eventSchema.virtual('formattedDate').get(function () {
  if (!this.date) return null;
  return this.date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
});

eventSchema.pre('save', async function () {
  if (!this.isModified('title')) return;
  
  let baseSlug = this.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();

  const existingEvent = await this.constructor.findOne({ slug: baseSlug, _id: { $ne: this._id } });
  this.slug = existingEvent
    ? `${baseSlug}-${this._id.toString().slice(-4)}`
    : baseSlug;
});

eventSchema.index({ category: 1 });
eventSchema.index({ isUpcoming: 1, date: 1 });
eventSchema.index({ isFeatured: 1 });
eventSchema.index({ isPublished: 1 });
eventSchema.index({ displayOrder: 1 });
eventSchema.index({ createdAt: -1 });
eventSchema.index({ isPublished: 1, isUpcoming: 1, date: 1 });

module.exports = mongoose.model('Event', eventSchema);
