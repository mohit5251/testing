export const sendResponse = (
  res,
  statusCode = 200,
  data = null,
  message = "Success",
) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
