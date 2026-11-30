// Runs when no route matched the request.
const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Express 5 sends errors thrown in async controllers here automatically.
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  let status = err.status || err.statusCode || 500;
  let message = err.message || 'Something went wrong';
  let errors;

  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Request body is not valid JSON';
  } else if (err.name === 'ValidationError') {
    // Mongoose schema validation
    status = 400;
    message = 'Please fix the highlighted fields';
    errors = Object.fromEntries(
      Object.values(err.errors).map((item) => [item.path, item.message])
    );
  } else if (err.name === 'CastError') {
    status = 400;
    message = `Invalid value for ${err.path}`;
  } else if (err.code === 11000) {
    // Duplicate value on a unique index
    status = 409;
    const field = Object.keys(err.keyValue || {}).includes('email') ? 'email' : 'record';
    message = field === 'email' ? 'This email is already in use' : 'This record already exists';
    errors = { [field]: message };
  }

  if (status >= 500) {
    console.error(err);
    message = 'Something went wrong on the server';
  }

  res.status(status).json({ success: false, message, ...(errors && { errors }) });
};

module.exports = { notFound, errorHandler };
