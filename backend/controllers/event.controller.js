const BaseController = require('./base.controller');
const eventService = require('../services/event.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class EventController extends BaseController {
  constructor() {
    super(eventService, 'Event');
  }

  getFeaturedEvents = asyncHandler(async (req, res) => {
    const events = await this.service.getFeaturedEvents();
    res.status(200).json(new ApiResponse(200, events, 'Featured events fetched successfully'));
  });

  getUpcomingEvents = asyncHandler(async (req, res) => {
    const events = await this.service.getUpcomingEvents();
    res.status(200).json(new ApiResponse(200, events, 'Upcoming events fetched successfully'));
  });

  getPortfolioEvents = asyncHandler(async (req, res) => {
    const options = {
      page: req.query.page,
      limit: req.query.limit,
      sort: req.query.sort ? JSON.parse(req.query.sort) : { createdAt: -1 }
    };
    const query = { ...req.query };
    delete query.page;
    delete query.limit;
    delete query.sort;

    const events = await this.service.getPortfolioEvents(query, options);
    res.status(200).json(new ApiResponse(200, events, 'Portfolio events fetched successfully'));
  });

  getBySlug = asyncHandler(async (req, res) => {
    const event = await this.service.getBySlug(req.params.slug);
    res.status(200).json(new ApiResponse(200, event, 'Event fetched successfully'));
  });
}

module.exports = new EventController();
