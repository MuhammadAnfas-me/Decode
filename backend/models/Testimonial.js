const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    role: {
      type: String,
      required: [true, 'Client role is required'],
      trim: true,
      maxlength: [80, 'Role cannot exceed 80 characters'],
    },
    text: {
      type: String,
      required: [true, 'Testimonial text is required'],
      trim: true,
      minlength: [20, 'Testimonial must be at least 20 characters'],
      maxlength: [400, 'Testimonial cannot exceed 400 characters'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
      default: 5,
    },
    image: {
      type: String,
      required: [true, 'Client photo is required'],
      validate: {
        validator: (v) => /^https?:\/\/.+/.test(v),
        message: 'Image must be a valid URL',
      },
    },
    cloudinaryPublicId: {
      type: String,
      required: [true, 'Cloudinary public ID is required'],
      trim: true,
    },
    eventRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      default: null,
    },
    eventCategory: {
      type: String,
      enum: ['Wedding', 'Corporate', 'Birthday', 'Private Party', 'Stage Show', 'Concert', 'Other'],
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      min: [0, 'Display order cannot be negative'],
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

testimonialSchema.pre('findOneAndDelete', async function () {
  const doc = await this.model.findOne(this.getFilter());
  if (doc && doc.cloudinaryPublicId) {
    const { cloudinary } = require('../config/cloudinary');
    await cloudinary.uploader.destroy(doc.cloudinaryPublicId);
  }
});

testimonialSchema.statics.getAverageRating = async function () {
  const result = await this.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  return result[0] || { avgRating: 0, count: 0 };
};

testimonialSchema.index({ isActive: 1, displayOrder: 1 });
testimonialSchema.index({ eventCategory: 1 });
testimonialSchema.index({ rating: -1 });
testimonialSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
