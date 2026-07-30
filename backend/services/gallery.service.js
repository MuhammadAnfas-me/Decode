const BaseService = require('./base.service');
const Gallery = require('../models/Gallery');

class GalleryService extends BaseService {
  constructor() {
    super(Gallery, 'Gallery');
  }

  async getActiveGallery(query = {}, options = {}) {
    const filter = { ...query, isActive: true };
    return await this.getAll(filter, { ...options, sort: { displayOrder: 1, createdAt: -1 } });
  }
}

module.exports = new GalleryService();
