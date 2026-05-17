import express from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/userController.js";
import { zodValidator } from "../middleware/zodValidator.middleware.js";
import { registerSchema } from "../zodSchemas/registerSchemas.js";
import { loginSchema } from "../zodSchemas/loginSchema.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { sendResponse } from "../utils/sendResponse.js";

const router = express.Router();

router.route("/register").post(zodValidator(registerSchema), registerUser);

router.route("/login").post(zodValidator(loginSchema), loginUser);

router.route("/me").get(authenticate, (req, res) => {
  return sendResponse(res, 200, req.user, "Success");
});

router.route("/logout").get(authenticate, logoutUser);

export const userRouter = router;
