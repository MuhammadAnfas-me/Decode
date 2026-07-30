const BaseService = require('./base.service');
const Enquiry = require('../models/Enquiry');

class EnquiryService extends BaseService {
  constructor() {
    super(Enquiry, 'Enquiry');
  }

  async createEnquiry(data, ipAddress) {
    return await this.model.create({ ...data, ipAddress });
  }

  async getUnreadCount() {
    return await this.model.getUnreadCount();
  }

  async getStatusSummary() {
    return await this.model.getStatusSummary();
  }

  async markAsRead(id) {
    return await this.update(id, { isRead: true });
  }
}

module.exports = new EnquiryService();
