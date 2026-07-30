const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class BaseController {
  constructor(service, name) {
    this.service = service;
    this.name = name;

    this.getAll = asyncHandler(async (req, res) => {
      const options = {
        page: req.query.page,
        limit: req.query.limit,
        sort: req.query.sort ? JSON.parse(req.query.sort) : { createdAt: -1 }
      };
      // Omit pagination fields from the filter query
      const query = { ...req.query };
      delete query.page;
      delete query.limit;
      delete query.sort;

      const result = await this.service.getAll(query, options);
      res.status(200).json(new ApiResponse(200, result, `${this.name}s fetched successfully`));
    });

    this.getById = asyncHandler(async (req, res) => {
      const doc = await this.service.getById(req.params.id);
      res.status(200).json(new ApiResponse(200, doc, `${this.name} fetched successfully`));
    });

    this.create = asyncHandler(async (req, res) => {
      const doc = await this.service.create(req.body);
      res.status(201).json(new ApiResponse(201, doc, `${this.name} created successfully`));
    });

    this.update = asyncHandler(async (req, res) => {
      const doc = await this.service.update(req.params.id, req.body);
      res.status(200).json(new ApiResponse(200, doc, `${this.name} updated successfully`));
    });

    this.delete = asyncHandler(async (req, res) => {
      const doc = await this.service.delete(req.params.id);
      res.status(200).json(new ApiResponse(200, doc, `${this.name} deleted successfully`));
    });
  }
}

module.exports = BaseController;
