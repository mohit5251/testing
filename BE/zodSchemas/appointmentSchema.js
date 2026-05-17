import { z } from "zod";

export const appointmentSchema = z.object({
  patientName: z
    .string("patient name is required")
    .min(2, "Patient name must be at least 2 characters"),

  email: z.string("Email is required").email("Invalid email address"),

  phoneNumber: z
    .string("Phone Number is required")
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number too long"),

  notes: z
    .string("note/symptoms is Required")
    .min(5, "Please describe symptoms (min 5 chars)"),

  doctorName: z
    .string("Doctor name is Required")
    .min(2, "Doctor name is required"),

  appointmentDate: z
    .string("Appointment Date is Required")
    .refine((date) => !isNaN(Date.parse(date)), {
      message: "Invalid date",
    }),

  appointmentTime: z
    .string("Appointment Time is Required")
    .min(1, "Time is required"),

  patientImage: z.any().optional(),
});
