export const sendError = (
  res,
  statusCode = 500,
  message = "Internal Server Error",
) => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};
