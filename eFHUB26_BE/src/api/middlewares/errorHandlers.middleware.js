const createError = require("http-errors");

// Middleware bắt lỗi 400 (Bad Request)
const handleBadRequest = (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return next(createError(400, "Bad Request: Missing required data"));
  }
  next();
};

// Middleware bắt lỗi 404 (Not Found)
const handleNotFound = (req, res, next) => {
  next(createError(404, "Not Found"));
};

// Middleware xử lý lỗi chung
const handleServerErrors = (err, req, res, next) => {
  console.error("🔥 Error:", err);
  res.status(err.status || 500).json({
    success: false,
    error: {
      status: err.status || 500,
      message: err.message || "Internal Server Error",
    },
  });
};

module.exports = {
  handleBadRequest,
  handleNotFound,
  handleServerErrors,
};
