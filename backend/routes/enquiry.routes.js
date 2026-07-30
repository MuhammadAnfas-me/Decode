const express = require('express');
const router = express.Router();
const enquiryController = require('../controllers/enquiry.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public Route (Contact Form Submission)
router.post('/', enquiryController.createEnquiry);

// Admin Routes
router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.get('/unread-count', enquiryController.getUnreadCount);
router.get('/status-summary', enquiryController.getStatusSummary);
router.patch('/:id/read', enquiryController.markAsRead);

router.route('/')
  .get(enquiryController.getAll);

router.route('/:id')
  .get(enquiryController.getById)
  .put(enquiryController.update)
  .delete(enquiryController.delete);

module.exports = router;
