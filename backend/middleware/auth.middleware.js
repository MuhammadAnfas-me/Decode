const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const Admin = require('../models/Admin');

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    req.admin = await Admin.findById(decoded.id).select('-password');
    
    if (!req.admin) {
      throw new ApiError(401, 'Not authorized, admin not found');
    }
    
    if (!req.admin.isActive) {
      throw new ApiError(401, 'Not authorized, admin account deactivated');
    }

    next();
  } else {
    throw new ApiError(401, 'Not authorized, no token');
  }
});

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      return next(new ApiError(
        403,
        `Role (${req.admin?.role}) is not authorized to access this resource`
      ));
    }
    next();
  };
};

module.exports = { protect, authorize };
