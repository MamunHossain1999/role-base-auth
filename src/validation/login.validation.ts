import { z } from "zod";

export const loginValidationSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

// Automatically infer TypeScript type from Zod
export type LoginValidationType = z.infer<typeof loginValidationSchema>;
