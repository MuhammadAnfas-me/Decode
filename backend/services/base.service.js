const ApiError = require('../utils/ApiError');

class BaseService {
  constructor(model, modelName) {
    this.model = model;
    this.modelName = modelName;
  }

  async getAll(query = {}, options = {}) {
    const { page = 1, limit = 12, sort = { createdAt: -1 }, select = '' } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.model.find(query).sort(sort).skip(skip).limit(limit).select(select).lean(),
      this.model.countDocuments(query),
    ]);

    return {
      data,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }

  async getById(id) {
    const doc = await this.model.findById(id).lean();
    if (!doc) {
      throw new ApiError(404, `${this.modelName} not found`);
    }
    return doc;
  }

  async create(data) {
    return await this.model.create(data);
  }

  async update(id, data) {
    const doc = await this.model.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!doc) {
      throw new ApiError(404, `${this.modelName} not found`);
    }
    return doc;
  }

  async delete(id) {
    const doc = await this.model.findByIdAndDelete(id);
    if (!doc) {
      throw new ApiError(404, `${this.modelName} not found`);
    }
    return doc;
  }
}

module.exports = BaseService;
