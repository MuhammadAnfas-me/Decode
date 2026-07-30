/**
 * asyncHandler - Compatible with Express 5 (which handles async natively)
 * but we keep this for backwards compat and explicit error shaping.
 */
const asyncHandler = (fn) => (req, res, next) => {
  return Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
