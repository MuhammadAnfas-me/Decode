const BaseService = require('./base.service');
const Testimonial = require('../models/Testimonial');

class TestimonialService extends BaseService {
  constructor() {
    super(Testimonial, 'Testimonial');
  }

  async getActiveTestimonials() {
    return await this.model.find({ isActive: true })
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();
  }

  async getAverageRating() {
    return await this.model.getAverageRating();
  }
}

module.exports = new TestimonialService();
