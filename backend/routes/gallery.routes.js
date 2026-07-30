const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/gallery.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public Route
router.get('/active', galleryController.getActiveGallery);

// Admin Routes
router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.route('/')
  .get(galleryController.getAll)
  .post(galleryController.create);

router.route('/:id')
  .get(galleryController.getById)
  .put(galleryController.update)
  .delete(galleryController.delete);

module.exports = router;
