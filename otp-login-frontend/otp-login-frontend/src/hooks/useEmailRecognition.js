import { useEffect, useState } from "react";
import { recognizeEmail } from "../api/endpoints";
import { isValidEmail, normalizeEmail } from "../utils/validators";
import { useDebounce } from "./useDebounce";

/**
 * Runs a background recognition check once a complete, well-formed email is typed.
 * status: "idle" | "checking" | "registered" | "unregistered" | "error"
 */
export function useEmailRecognition(rawEmail) {
  const normalized = isValidEmail(rawEmail) ? normalizeEmail(rawEmail) : "";
  const debounced = useDebounce(normalized, 400);
  const [result, setResult] = useState({ email: "", status: "idle" });

  useEffect(() => {
    if (!debounced) {
      setResult({ email: "", status: "idle" });
      return undefined;
    }
    const ctrl = new AbortController();
    setResult({ email: debounced, status: "checking" });
    recognizeEmail(debounced, ctrl.signal)
      .then((r) => setResult({ email: debounced, status: r.registered ? "registered" : "unregistered" }))
      .catch((e) => {
        if (e.name !== "AbortError") setResult({ email: debounced, status: "error" });
      });
    return () => ctrl.abort();
  }, [debounced]);

  // A result only counts if it belongs to the email currently in the box
  let status = "idle";
  if (normalized) status = result.email === normalized ? result.status : "checking";
  return { status, email: normalized };
}
