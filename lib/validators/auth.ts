import { z } from "zod";

const email = z.email("Enter a valid email address");
const password = z.string().min(6, "Password must be at least 6 characters");

export const loginSchema = z.object({ email, password });

export const signupSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100, "Name is too long"),
  email,
  password,
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
