import { request } from "./client";

export const registerUser = (payload) => request("/api/users/register", { method: "POST", body: payload });

export const recognizeEmail = (email, signal) =>
  request(`/api/users/recognize?email=${encodeURIComponent(email)}`, { signal });

export const verifyCode = (payload) => request("/api/auth/verify-code", { method: "POST", body: payload });

export const submitCheckout = (payload) => request("/api/checkout", { method: "POST", body: payload });
