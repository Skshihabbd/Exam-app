// services/auth.service.ts
import bcrypt from "bcryptjs";
import {
  registerSchema,
  loginSchema,
  googleSchema,
} from "../validators/userValidator";
import { User } from "../models/Users";

/**
 * Credentials Registration
 */
export const registerUserService = async (payload: unknown) => {
  const data = registerSchema.parse(payload);

  console.log(data);

  const exists = await User.findOne({ email: data.email });
  if (exists) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    provider: "credentials",
    role: data.role,
  });

  return user;
};

/**
 * Credentials Login
 */
export const credentialsLoginService = async (payload: unknown) => {
  const data = loginSchema.parse(payload);
  console.log(payload);

  const user = await User.findOne({ email: data.email });
  if (!user || !user.password) {
    throw new Error("Invalid emailsss or password");
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw new Error("Invalid emails or password");
  }

  return user;
};

/**
 * Google Login
 * - user থাকলে → return
 * - user না থাকলে → create
 */
export const googleLoginService = async (payload: unknown) => {
  const data = googleSchema.parse(payload);

  let user = await User.findOne({ email: data.email });

  if (!user) {
    user = await User.create({
      name: data.name,
      email: data.email,
      provider: "google",
      role: "user",
    });
  }

  return user;
};
