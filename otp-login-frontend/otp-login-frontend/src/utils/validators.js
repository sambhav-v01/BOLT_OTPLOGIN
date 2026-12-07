
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;
const NAME_RE = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;

export const normalizeEmail = (v) => (v || "").trim().toLowerCase();
export const isValidEmail = (v) => EMAIL_RE.test((v || "").trim());
export const isValidPhone = (v) => PHONE_RE.test((v || "").trim());
export const isValidCode = (v) => /^\d{6}$/.test(v || "");

export const isValidName = (v) => NAME_RE.test((v || "").trim());

export function validateName(v, fieldName = "Name") {
  if (!(v || "").trim()) {
    return `${fieldName} is required`;
  }

  if (!isValidName(v)) {
    return `Enter a valid ${fieldName.toLowerCase()}`;
  }

  return "";
}

export function validateEmail(v) {
  if (!(v || "").trim()) return "Email is required";
  if (!isValidEmail(v)) return "Enter a complete email address";
  return "";
}

