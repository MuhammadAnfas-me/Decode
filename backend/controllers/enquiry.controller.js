const BaseController = require('./base.controller');
const enquiryService = require('../services/enquiry.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const crypto = require('crypto');

class EnquiryController extends BaseController {
  constructor() {
    super(enquiryService, 'Enquiry');
  }

  createEnquiry = asyncHandler(async (req, res) => {
    // Hash IP address for privacy/spam tracking
    const rawIp = req.ip || req.connection.remoteAddress;
    const ipAddress = crypto.createHash('sha256').update(rawIp).digest('hex');

    const enquiry = await this.service.createEnquiry(req.body, ipAddress);
    res.status(201).json(new ApiResponse(201, { id: enquiry._id, status: 'submitted' }, 'Enquiry submitted successfully'));
  });

  getUnreadCount = asyncHandler(async (req, res) => {
    const count = await this.service.getUnreadCount();
    res.status(200).json(new ApiResponse(200, { count }, 'Unread count fetched successfully'));
  });

  getStatusSummary = asyncHandler(async (req, res) => {
    const summary = await this.service.getStatusSummary();
    res.status(200).json(new ApiResponse(200, summary, 'Status summary fetched successfully'));
  });

  markAsRead = asyncHandler(async (req, res) => {
    const enquiry = await this.service.markAsRead(req.params.id);
    res.status(200).json(new ApiResponse(200, enquiry, 'Enquiry marked as read'));
  });
}

module.exports = new EnquiryController();
