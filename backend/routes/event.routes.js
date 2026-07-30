const express = require('express');
const router = express.Router();
const eventController = require('../controllers/event.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public Routes
router.get('/featured', eventController.getFeaturedEvents);
router.get('/upcoming', eventController.getUpcomingEvents);
router.get('/portfolio', eventController.getPortfolioEvents);
router.get('/slug/:slug', eventController.getBySlug);

// Admin Routes
router.use(protect); // Apply to all routes below
router.use(authorize('admin', 'superadmin'));

router.route('/')
  .get(eventController.getAll)
  .post(eventController.create);

router.route('/:id')
  .get(eventController.getById)
  .put(eventController.update)
  .delete(eventController.delete);

module.exports = router;
