import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerUser } from '../api/endpoints';
import Field from '../components/Field';
import { validateEmail,validateName} from '../utils/validators';

const EMPTY = { email: '', firstName: '', lastName: '' };

function validate(f) {
  return {
    email: validateEmail(f.email),
    firstName: validateName(f.firstName, 'First name'),
    lastName: validateName(f.lastName, 'Last name'),
  };
}

export default function RegisterPage() {
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const errors = validate(form);
  const show = (name) => (touched[name] ? errors[name] || serverErrors[name] : serverErrors[name]) || '';

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => {
      setForm((f) => ({ ...f, [name]: e.target.value }));
      setServerErrors((s) => ({ ...s, [name]: undefined }));
      setFormError('');
    },
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    error: show(name),
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ email: true, firstName: true, lastName: true });
    if (Object.values(errors).some(Boolean)) return;
    setLoading(true);
    setFormError('');
    try {
      const res = await registerUser({
        email: form.email.trim(),
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
      });
      setResult(res);
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length) setServerErrors(err.fieldErrors);
      else if (err.status === 409) setServerErrors({ email: err.message });
      else setFormError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(result.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the code is visible anyway */
    }
  }

  if (result) {
    return (
      <section className="card card--center">
        <h1>You&rsquo;re registered, {result.firstName}! 🎉</h1>
        <p className="muted">Save this code. You&rsquo;ll need it to log in at checkout.</p>
        <div className="code-box" aria-label="Your login code">
          {result.code.split('').map((d, i) => (
            <span key={i} className="code-box__digit">{d}</span>
          ))}
        </div>
        <div className="stack">
          <button type="button" className="btn btn--secondary" onClick={copyCode}>
            {copied ? 'Copied ✓' : 'Copy code'}
          </button>
          <Link to="/" className="btn btn--primary">Go to checkout</Link>
        </div>
        <p className="notice" role="note">This code is shown only once. Keep it somewhere safe.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h1>Create your account</h1>
      <p className="muted">Register once and log in quickly at checkout with a 6-digit code.</p>
      <form onSubmit={handleSubmit} noValidate>
        {formError && <div className="alert alert--error" role="alert">{formError}</div>}
        <Field label="Email address" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" {...bind('email')} />
        <div className="row">
          <Field label="First name" autoComplete="given-name" {...bind('firstName')} />
          <Field label="Last name" autoComplete="family-name" {...bind('lastName')} />
        </div>
        <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
          {loading ? 'Registering…' : 'Register'}
        </button>
      </form>
    </section>
  );
}
