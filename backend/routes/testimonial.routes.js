const express = require('express');
const router = express.Router();
const testimonialController = require('../controllers/testimonial.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public Routes
router.get('/active', testimonialController.getActiveTestimonials);
router.get('/rating', testimonialController.getAverageRating);

// Admin Routes
router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.route('/')
  .get(testimonialController.getAll)
  .post(testimonialController.create);

router.route('/:id')
  .get(testimonialController.getById)
  .put(testimonialController.update)
  .delete(testimonialController.delete);

module.exports = router;
