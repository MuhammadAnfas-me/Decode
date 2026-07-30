const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const jwt = require('jsonwebtoken');

class AuthService {
  generateToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || '1d',
    });
  }

  async login(username, password) {
    if (!username || !password) {
      throw new ApiError(400, 'Please provide username and password');
    }

    // Find admin by username and include password field
    const admin = await Admin.findOne({ username, isActive: true }).select('+password');

    if (!admin) {
      throw new ApiError(401, 'Invalid credentials');
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid credentials');
    }

    // Update last login without triggering full validation
    await Admin.findByIdAndUpdate(admin._id, { lastLogin: new Date() });

    return {
      _id: admin._id,
      username: admin.username,
      email: admin.email,
      displayName: admin.displayName,
      role: admin.role,
      token: this.generateToken(admin._id),
    };
  }
}

module.exports = new AuthService();
