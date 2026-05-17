import { sendError } from "../utils/sendError.js";

export const zodValidator = (schema) => async (req, res, next) => {
  try {
    const parseBody = await schema.parseAsync(req.body);
    req.body = parseBody;
    next();
  } catch (error) {
    console.log(error);

    sendError(res, 400, error.issues[0]?.message);
  }
};
