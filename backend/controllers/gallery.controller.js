const BaseController = require('./base.controller');
const galleryService = require('../services/gallery.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class GalleryController extends BaseController {
  constructor() {
    super(galleryService, 'Gallery');
  }

  getActiveGallery = asyncHandler(async (req, res) => {
    const options = {
      page: req.query.page,
      limit: req.query.limit
    };
    
    const query = { ...req.query };
    delete query.page;
    delete query.limit;

    const gallery = await this.service.getActiveGallery(query, options);
    res.status(200).json(new ApiResponse(200, gallery, 'Active gallery fetched successfully'));
  });
}

module.exports = new GalleryController();
