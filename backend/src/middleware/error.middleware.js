module.exports = (err, req, res, next) => {
  const status = err.statusCode || 500;

  console.error({
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method
  });

  res.status(status).json({
    message: status === 500 ? "Internal Server Error" : err.message
  });
};
