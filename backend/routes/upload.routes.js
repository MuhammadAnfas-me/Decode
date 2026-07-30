const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const { protect, authorize } = require('../middleware/auth.middleware');
const ApiResponse = require('../utils/ApiResponse');

router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.post('/', upload.single('image'), (req, res) => {
  if (!req.file) {
    throw new require('../utils/ApiError')(400, 'Please upload an image');
  }
  
  res.status(200).json(new ApiResponse(200, {
    url: req.file.path,
    public_id: req.file.filename
  }, 'Image uploaded successfully'));
});

module.exports = router;
