const authService = require('../services/auth.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class AuthController {
  login = asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    const adminData = await authService.login(username, password);
    res.status(200).json(new ApiResponse(200, adminData, 'Login successful'));
  });

  getMe = asyncHandler(async (req, res) => {
    // req.admin is set by auth middleware
    res.status(200).json(new ApiResponse(200, req.admin, 'Profile fetched successfully'));
  });
}

module.exports = new AuthController();
