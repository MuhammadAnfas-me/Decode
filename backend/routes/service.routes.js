const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/service.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public Route
router.get('/active', serviceController.getActiveServices);

// Admin Routes
router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.route('/')
  .get(serviceController.getAll)
  .post(serviceController.create);

router.route('/:id')
  .get(serviceController.getById)
  .put(serviceController.update)
  .delete(serviceController.delete);

module.exports = router;
