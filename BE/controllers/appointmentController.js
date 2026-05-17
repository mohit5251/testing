import Appointment from "../models/appointment.js";
import { io } from "../server.js";
import { generateSummary } from "../services/generateSummary.js";
import { sendError } from "../utils/sendError.js";
import { sendResponse } from "../utils/sendResponse.js";
import fs from "fs";
import path from "path";

export const addAppointment = async (req, res) => {
  try {
    const {
      patientName,
      email,
      phoneNumber,
      notes,
      doctorName,
      appointmentDate,
      appointmentTime,
    } = req.body;

    if (
      !patientName ||
      !email ||
      !phoneNumber ||
      !notes ||
      !doctorName ||
      !appointmentDate ||
      !appointmentTime
    ) {
      return sendError(res, 400, "Please fill all required fields");
    }

    if (!req.file) {
      return sendError(res, 400, "Please upload Patient Image");
    }

    const existingAppointment = await Appointment.findOne({
      doctorName,
      appointmentDate,
      appointmentTime,
    });

    if (existingAppointment) {
      return sendError(res, 400, "This slot is already booked");
    }

    const appointment = await Appointment.create({
      patientName,
      email,
      phoneNumber,
      patientImage: req.file?.originalname,
      notes,
      doctorName,
      appointmentDate,
      appointmentTime,
    });

    io.emit("newAppointment", appointment);

    generateSummary(appointment._id, notes);

    return sendResponse(
      res,
      201,
      appointment,
      "Appointment booked successfully",
    );
  } catch (error) {
    console.log(error);
    return sendError(res, 500, "Internal Server error");
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });

    const totalAppointments = appointments.length;

    return sendResponse(
      res,
      200,
      { appointments, totalAppointments },
      "Appointments fetched successfully",
    );
  } catch (error) {
    console.error("Get Appointments Error:", error);
    return res.sendError(res, 500, "Failed to fetch appointments");
  }
};

export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return sendError(res, 404, "Appointment not found");
    }

    if (appointment.patientImage) {
      const imagePath = path.join(
        process.cwd(),
        "public",
        appointment.patientImage,
      );

      fs.unlink(imagePath, (err) => {
        if (err) {
          console.log("Image delete error:", err.message);
        }
      });
    }

    await Appointment.findByIdAndDelete(id);

    io.emit("appointmentDeleted", { id });

    return sendResponse(res, 200, null, "Appointment deleted successfully");
  } catch (error) {
    console.log(error);
    return res.sendError(res, 500, "Failed to delete appointments");
  }
};
