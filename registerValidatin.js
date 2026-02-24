import { z } from "zod";

export const registerSchema = z.object({
  firstName: z.string().min(1, "firstName must be at least 3 characters"),
  lastName: z.string().min(1, "Last name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  gender: z.enum(["male", "female"], "Please select your gender"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
