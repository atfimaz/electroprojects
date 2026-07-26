import crypto from "crypto";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import Razorpay from "razorpay";

const envPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.env",
);
dotenv.config({ path: envPath });

const keyId = (process.env.RAZORPAY_KEY_ID || "").trim();
const keySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();
const isConfigured = Boolean(keyId && keySecret && keyId !== "rzp_test_dummy");

let razorpay = null;
if (isConfigured) {
  razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
}

export const getRazorpayKeyId = () => keyId || "";

export const isRazorpayConfigured = () => isConfigured;

export const createRazorpayOrder = async ({
  amount,
  currency = "INR",
  receipt,
}) => {
  if (!isConfigured) {
    return {
      id: `order_dev_${Date.now()}`,
      amount: amount * 100,
      currency,
      receipt,
      status: "created",
      devMode: true,
    };
  }

  return razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency,
    receipt,
  });
};

export const verifyRazorpaySignature = ({ orderId, paymentId, signature }) => {
  if (!isConfigured) {
    return process.env.NODE_ENV !== "production";
  }

  const body = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(body)
    .digest("hex");
  return expected === signature;
};

export const verifyWebhookSignature = (body, signature) => {
  if (!isConfigured) return process.env.NODE_ENV !== "production";
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(body)
    .digest("hex");
  return expected === signature;
};
