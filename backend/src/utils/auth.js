import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

const envPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.env",
);
dotenv.config({ path: envPath });

const getSecret = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required`);
  }
  return value;
};

export const createToken = (payload, expiresIn = "7d") => {
  return jwt.sign(payload, getSecret("JWT_SECRET"), { expiresIn });
};

export const createRefreshToken = (payload) => {
  return jwt.sign(payload, getSecret("JWT_REFRESH_SECRET"), {
    expiresIn: "30d",
  });
};

export const verifyToken = (token, secret) => {
  const resolved = secret || process.env.JWT_SECRET;
  if (!resolved) throw new Error("JWT secret is required");
  return jwt.verify(token, resolved);
};

export const hashPassword = async (password) => {
  return bcrypt.hash(password, 10);
};

export const comparePassword = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};
