module.exports = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message || "Server Error";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  }
  res.status(status).json({ success: false, message });
};
