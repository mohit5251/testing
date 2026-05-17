import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string("UserName or Email is Required")
    .min(1, "UserName or Email is Required")
    .min(3, "UserName or Email must be at least 3 characters")
    .max(30, "UserName or Email must be less than 30 characters")
    .trim(),

  password: z
    .string("Password is Required")
    .min(1, "Password is Required")
    .min(6, "Password must be at least 6 characters"),
});
