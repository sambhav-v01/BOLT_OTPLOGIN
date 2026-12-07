import { useEffect, useRef, useState } from "react";
import { verifyCode } from "../api/endpoints";
import { isValidCode } from "../utils/validators";

export default function OtpModal({ email, onSuccess, onSkip }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  // Focus the input, lock page scroll, allow Escape to skip
  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onSkip();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onSkip]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValidCode(code)) {
      setError("Enter the 6-digit code you received at registration");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await verifyCode({ email, code });
      onSuccess({ userId: res.userId, email, firstName: res.firstName, lastName: res.lastName });
    } catch (err) {
      setError(err.message);
      setCode("");
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="otp-title">
        <h2 id="otp-title">Welcome back 👋</h2>
        <p className="muted">
          We recognise <strong className="break">{email}</strong>. Enter your 6-digit code to log in.
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="otp-code" className="sr-only">6-digit code</label>
          <input
            id="otp-code"
            ref={inputRef}
            className={`input otp-input${error ? " input--error" : ""}`}
            value={code}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
              setError("");
            }}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="••••••"
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "otp-error" : undefined}
          />
          {error && <p id="otp-error" className="field__error" role="alert">{error}</p>}
          <div className="modal__actions">
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? "Verifying…" : "Log in"}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onSkip} disabled={loading}>
              Skip and continue as guest
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
