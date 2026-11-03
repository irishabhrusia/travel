/**
 * Central Error Handler Middleware
 * Formats all errors into consistent JSON response format: { success, message, data }
 */
const errorHandler = (err, req, res, next) => {
  console.error('❌ Server Error:', err.stack || err.message || err);

  let statusCode = err.statusCode || err.status || (err.name === 'MulterError' ? 400 : null) || (res.statusCode !== 200 && res.statusCode !== 201 ? res.statusCode : 500);
  let message = err.message || 'Internal Server Error';

  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 400;
    message = 'File size limit exceeded. Maximum allowed size is 2 MB per image.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    data: null,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;

