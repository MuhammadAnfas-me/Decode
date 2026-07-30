const BaseController = require('./base.controller');
const serviceService = require('../services/service.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class ServiceController extends BaseController {
  constructor() {
    super(serviceService, 'Service');
  }

  getActiveServices = asyncHandler(async (req, res) => {
    const services = await this.service.getActiveServices();
    res.status(200).json(new ApiResponse(200, services, 'Active services fetched successfully'));
  });
}

module.exports = new ServiceController();
