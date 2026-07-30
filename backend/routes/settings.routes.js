const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public Route
router.get('/', settingsController.getSettings);

// Admin Route
router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.put('/', settingsController.updateSettings);

module.exports = router;
