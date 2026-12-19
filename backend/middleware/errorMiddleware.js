const notFoundHandler = (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Resource not found.',
  });
};

const createErrorHandler = (isProd) => (err, _req, res, _next) => {
  if (res.headersSent) {
    return;
  }

  if (err && err.code === 'CORS_DENIED') {
    return res.status(403).json({
      success: false,
      message: 'Origin not permitted by CORS policy.',
    });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON payload.',
    });
  }

  if (err && (err.type === 'entity.too.large' || err.status === 413)) {
    return res.status(413).json({
      success: false,
      message: 'Request payload is too large.',
    });
  }

  if (err && err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Submitted data failed validation.',
    });
  }

  if (err && err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid identifier format.',
    });
  }

  if (err && err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A record with that unique value already exists.',
    });
  }

  const statusCode =
    err && Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;

  if (!isProd) {
    console.error('[SERVER ERROR]', err);
  } else {
    console.error('[SERVER ERROR]', err && err.name ? err.name : 'Error', err && err.message ? err.message : '');
  }

  return res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Internal server error.' : err.message || 'Request failed.',
  });
};

module.exports = {
  notFoundHandler,
  createErrorHandler,
};
