// validations/auth.zod.ts
import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role:z.enum(['user',"admin"]).optional()
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const googleSchema = z.object({
  name: z.string(),
  email: z.string().email(),
});
