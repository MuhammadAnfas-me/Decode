const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      required: true,
      trim: true,
      maxlength: [60, 'Site name cannot exceed 60 characters'],
      default: 'Decode Events',
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: [160, 'Tagline cannot exceed 160 characters'],
      default: 'We curate unforgettable moments with precision, elegance, and luxury.',
    },
    heroHeading: {
      type: String,
      trim: true,
      maxlength: [80, 'Hero heading cannot exceed 80 characters'],
      default: 'Crafting Extraordinary Experiences',
    },
    contact: {
      email: {
        type: String,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Invalid email format'],
        default: 'hello@decodeevents.com',
      },
      phone: {
        type: String,
        trim: true,
        default: '+91 98765 43210',
      },
      address: {
        type: String,
        trim: true,
        maxlength: [200, 'Address cannot exceed 200 characters'],
        default: '123 Luxury Avenue, Bandra West, Mumbai 400050',
      },
      mapLink: {
        type: String,
        default: null,
      },
    },
    social: {
      instagram:  { type: String, default: null },
      facebook:   { type: String, default: null },
      twitter:    { type: String, default: null },
      linkedin:   { type: String, default: null },
      youtube:    { type: String, default: null },
    },
    seo: {
      metaTitle: {
        type: String,
        maxlength: [70, 'Meta title cannot exceed 70 characters'],
        default: 'Decode Events — Premium Event Management',
      },
      metaDescription: {
        type: String,
        maxlength: [160, 'Meta description cannot exceed 160 characters'],
        default: 'Decode Events is a luxury event management company specialising in weddings, corporate events, private parties, and stage shows.',
      },
      ogImage: { type: String, default: null },
    },
    stats: {
      eventsHosted:     { type: Number, default: 150, min: 0 },
      satisfactionRate: { type: Number, default: 98, min: 0, max: 100 },
      teamMembers:      { type: Number, default: 35, min: 0 },
      yearsExperience:  { type: Number, default: 10, min: 0 },
    },
    footerText: {
      type: String,
      maxlength: [200, 'Footer text cannot exceed 200 characters'],
      default: 'Crafting extraordinary experiences and unforgettable moments with precision, elegance, and luxury.',
    },
    isMaintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

settingsSchema.statics.getSingleton = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

module.exports = mongoose.model('Settings', settingsSchema);
