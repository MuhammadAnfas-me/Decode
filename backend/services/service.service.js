const BaseService = require('./base.service');
const ServiceModel = require('../models/Service');

class ServiceService extends BaseService {
  constructor() {
    super(ServiceModel, 'Service');
  }

  async getActiveServices() {
    return await this.model.find({ isActive: true })
      .sort({ displayOrder: 1 })
      .lean();
  }
}

module.exports = new ServiceService();
