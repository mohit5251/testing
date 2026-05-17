import { z } from "zod";

export const registerSchema = z.object({
  userName: z
    .string("UserName is Required")
    .min(1, "UserName is Required")
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be less than 30 characters")
    .trim(),

  email: z
    .string("Email is Required")
    .min(1, "Email is Required")
    .email("Invalid email format")
    .trim()
    .toLowerCase(),

  password: z
    .string("Password is Required")
    .min(1, "Password is Required")
    .min(6, "Password must be at least 6 characters"),

  phoneNumber: z
    .string("Phone number is required")
    .regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),

  role: z.enum(["admin", "doctor", "receptionist"]),
});
