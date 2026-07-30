const BaseService = require('./base.service');
const Event = require('../models/Event');

class EventService extends BaseService {
  constructor() {
    super(Event, 'Event');
  }

  async getFeaturedEvents() {
    return await this.model.find({ isFeatured: true, isPublished: true })
      .select('title slug category location image description tags formattedDate _id isUpcoming')
      .sort({ displayOrder: 1, date: 1 })
      .limit(6)
      .lean({ virtuals: true });
  }

  async getUpcomingEvents() {
    return await this.model.find({ isUpcoming: true, isPublished: true, date: { $gte: new Date() } })
      .sort({ date: 1 })
      .lean({ virtuals: true });
  }

  async getPortfolioEvents(query = {}, options = {}) {
    const filter = { ...query, isUpcoming: false, isPublished: true };
    return await this.getAll(filter, options);
  }

  async getBySlug(slug) {
    const doc = await this.model.findOne({ slug, isPublished: true }).lean({ virtuals: true });
    if (!doc) {
      throw new require('../utils/ApiError')(404, 'Event not found');
    }
    return doc;
  }
}

module.exports = new EventService();
