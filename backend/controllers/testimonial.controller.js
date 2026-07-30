const BaseController = require('./base.controller');
const testimonialService = require('../services/testimonial.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class TestimonialController extends BaseController {
  constructor() {
    super(testimonialService, 'Testimonial');
  }

  getActiveTestimonials = asyncHandler(async (req, res) => {
    const testimonials = await this.service.getActiveTestimonials();
    res.status(200).json(new ApiResponse(200, testimonials, 'Active testimonials fetched successfully'));
  });

  getAverageRating = asyncHandler(async (req, res) => {
    const stats = await this.service.getAverageRating();
    res.status(200).json(new ApiResponse(200, stats, 'Average rating fetched successfully'));
  });
}

module.exports = new TestimonialController();
