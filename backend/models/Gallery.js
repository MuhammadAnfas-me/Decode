const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      maxlength: [80, 'Title cannot exceed 80 characters'],
      default: null,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Wedding', 'Birthday', 'Corporate', 'Concert', 'Private Party', 'Stage Show'],
        message: '{VALUE} is not a valid gallery category',
      },
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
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
    altText: {
      type: String,
      trim: true,
      maxlength: [125, 'Alt text cannot exceed 125 characters'],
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
    aspectRatio: {
      type: String,
      enum: ['portrait', 'landscape', 'square'],
      default: 'landscape',
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

gallerySchema.pre('findOneAndDelete', async function () {
  const doc = await this.model.findOne(this.getFilter());
  if (doc && doc.cloudinaryPublicId) {
    const { cloudinary } = require('../config/cloudinary');
    await cloudinary.uploader.destroy(doc.cloudinaryPublicId);
  }
});

gallerySchema.index({ category: 1, isActive: 1 });
gallerySchema.index({ isActive: 1, displayOrder: 1 });
gallerySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Gallery', gallerySchema);
