import { useCallback, useEffect, useState } from 'react';
import { submitCheckout } from '../api/endpoints';
import Field from '../components/Field';
import OtpModal from '../components/OtpModal';
import { useAuth } from '../context/AuthContext';
import { useEmailRecognition } from '../hooks/useEmailRecognition';
import { isValidPhone, normalizeEmail, validateEmail } from '../utils/validators';

const EMPTY = { email: '', phone: '', shippingAddress: '' };

function validate(f) {
  return {
    email: validateEmail(f.email),
    phone: !f.phone.trim()
      ? 'Phone number is required'
      : isValidPhone(f.phone)
        ? ''
        : 'Enter a valid 10-digit mobile number',
    shippingAddress: f.shippingAddress.trim() ? '' : 'Shipping address is required',
  };
}

export default function CheckoutPage() {
  const { user, login, logout } = useAuth();
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [skippedEmail, setSkippedEmail] = useState('');

  const { status, email: recognizedEmail } = useEmailRecognition(form.email);

  // Logged-in identity is tied to the email: changing it ends the session
  useEffect(() => {
    if (user && normalizeEmail(form.email) !== user.email) logout();
  }, [form.email, user, logout]);

  const showModal = status === 'registered' && !user && skippedEmail !== recognizedEmail;
  const handleSkip = useCallback(() => setSkippedEmail(recognizedEmail), [recognizedEmail]);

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
    setTouched({ email: true, phone: true, shippingAddress: true });
    if (Object.values(errors).some(Boolean)) return;
    setLoading(true);
    setFormError('');
    try {
      const res = await submitCheckout({
        email: form.email.trim(),
        phone: form.phone.trim(),
        shippingAddress: form.shippingAddress.trim(),
        userId: user ? user.userId : null,
      });
      setOrder(res);
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length) setServerErrors(err.fieldErrors);
      else setFormError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function startOver() {
    setOrder(null);
    setForm(EMPTY);
    setTouched({});
    setSkippedEmail('');
    logout();
  }

  if (order) {
    return (
      <section className="card card--center">
        <div className="success-icon" aria-hidden="true">✓</div>
        <h1>Order placed!</h1>
        <p className="muted">
          {user ? `Thanks, ${user.firstName}. ` : ''}Your order <strong>#{order.orderId}</strong> has been recorded.
        </p>
        <button type="button" className="btn btn--primary" onClick={startOver}>Place another order</button>
      </section>
    );
  }

  const statusText = {
    checking: 'Checking email…',
    registered: user ? '' : 'Registered email found',
    error: 'Could not check this email right now. You can still continue.',
  }[status];

  return (
    <>
      <section className="card">
        {user && (
          <div className="welcome" role="status">
            <span className="avatar" aria-hidden="true">{user.firstName[0]}</span>
            <div>
              <div className="welcome__label">Logged in as</div>
              <div className="welcome__name">{user.firstName} {user.lastName}</div>
            </div>
          </div>
        )}

        <h1>Checkout</h1>
        <p className="muted">Enter your details to complete the order.</p>

        <form onSubmit={handleSubmit} noValidate>
          {formError && <div className="alert alert--error" role="alert">{formError}</div>}

          <Field
            label="Email address"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            hint={statusText}
            {...bind('email')}
          />
          <Field label="Phone number" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" {...bind('phone')} />
          <Field
            label="Shipping address"
            as="textarea"
            rows={3}
            autoComplete="street-address"
            placeholder="House no, street, city, state, PIN"
            {...bind('shippingAddress')}
          />

          <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
            {loading ? 'Placing order…' : 'Place order'}
          </button>
        </form>
      </section>

      {showModal && <OtpModal email={recognizedEmail} onSuccess={login} onSkip={handleSkip} />}
    </>
  );
}
