import express from "express";
import { upload } from "../middleware/multer.js";
import {
  addAppointment,
  deleteAppointment,
  getAppointments,
} from "../controllers/appointmentController.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { zodValidator } from "../middleware/zodValidator.middleware.js";
import { appointmentSchema } from "../zodSchemas/appointmentSchema.js";
import { authorize } from "../middleware/authroze.middleware.js";

const router = express.Router();

router
  .route("/")
  .post(
    authenticate,
    authorize("admin", "receptionist"),
    upload.single("patientImage"),
    zodValidator(appointmentSchema),
    addAppointment,
  );

router.route("/").get(authenticate, getAppointments);

router
  .route("/:id")
  .delete(authenticate, authorize("admin", "receptionist"), deleteAppointment);

export const appointmentRouter = router;
