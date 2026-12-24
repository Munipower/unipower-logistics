import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import FormField from './FormField';
import { CONTACT } from '../../data/company';
import { EMAIL_PATTERN, buildLeadBody, buildMailtoUrl, buildWhatsAppUrl, copyToClipboard } from '../../utils/lead';
import { trackEvent } from '../../utils/analytics';
import '../sections/sections.css';

const EMPTY = { name: '', email: '', message: '' };

export default function MessageForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [copied, setCopied] = useState(false);
  const summaryRef = useRef(null);

  const validate = (next) => {
    const found = {};
    if (!next.name.trim()) found.name = 'Please give us your name.';
    if (!next.email.trim()) found.email = 'Please give us your email address.';
    else if (!EMAIL_PATTERN.test(next.email.trim())) found.email = 'That email address does not look complete — please check it.';
    if (!next.message.trim()) found.message = 'Please write the message you would like to send.';
    return found;
  };

  const setValue = (key) => (value) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (!(key in errors)) return;
    const found = validate(next);
    setErrors((current) => {
      const updated = { ...current };
      if (found[key]) updated[key] = found[key];
      else delete updated[key];
      return updated;
    });
  };

  const handleBlur = (key) => () => {
    const found = validate(values);
    setErrors((current) => {
      const updated = { ...current };
      if (found[key]) updated[key] = found[key];
      else if (key in updated) delete updated[key];
      return updated;
    });
  };

  const summary = () =>
    buildLeadBody([
      ['Name', values.name],
      ['Email', values.email],
      ['Message', values.message],
    ]);

  const submit = (channel) => (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setCopied(false);
    if (Object.keys(found).length) {
      setNotice(null);
      summaryRef.current?.focus();
      return;
    }
    trackEvent('generate_lead', { form: 'contact', channel });

    if (channel === 'email') {
      window.location.href = buildMailtoUrl('Website enquiry — Uni Power Logistics', summary());
    } else {
      window.open(buildWhatsAppUrl(summary()), '_blank', 'noopener');
    }
    setNotice(channel);
  };

  const handleCopy = async () => setCopied(await copyToClipboard(summary()));
  const errorKeys = Object.keys(errors);

  return (
    <form onSubmit={submit('email')} noValidate data-component="message-form">
      {errorKeys.length ? (
        <div className="error-summary" ref={summaryRef} tabIndex={-1}>
          <p className="t-heading-sm">
            {errorKeys.length === 1 ? 'One field needs attention' : `${errorKeys.length} fields need attention`}
          </p>
          <ul className="error-summary__list">
            {errorKeys.map((key) => (
              <li key={key}>
                <a href={`#${key}`}>{errors[key]}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="form-grid" style={{ marginTop: errorKeys.length ? 'var(--s-lg)' : 0 }}>
        <FormField id="name" label="Your name" value={values.name} onChange={setValue('name')} onBlur={handleBlur('name')} required autoComplete="name" error={errors.name} />
        <FormField id="email" label="Business email" type="email" value={values.email} onChange={setValue('email')} onBlur={handleBlur('email')} required autoComplete="email" error={errors.email} />
        <FormField
          id="message"
          label="How can we help?"
          type="textarea"
          value={values.message}
          onChange={setValue('message')}
          onBlur={handleBlur('message')}
          required
          full
          error={errors.message}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary">
          <Mail size={18} aria-hidden="true" />
          Compose in my email app
        </button>
        <button type="button" className="btn btn--whatsapp" onClick={submit('whatsapp')}>
          <MessageCircle size={18} aria-hidden="true" />
          Compose in WhatsApp
        </button>
      </div>

      {notice ? (
        <div className="handoff" data-component="form-handoff">
          <p className="t-heading-sm">
            {notice === 'email' ? 'Your message is ready in your email app' : 'Your message is ready in WhatsApp'}
          </p>
          <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
            This website does not store or send anything. The message reaches us when you press send in your own email client or
            WhatsApp.
          </p>
          <div className="handoff__actions">
            <a className="btn btn--primary" href={buildMailtoUrl('Website enquiry — Uni Power Logistics', summary())}>
              <Mail size={18} aria-hidden="true" />
              Open the email draft again
            </a>
            <a className="btn btn--secondary" href={buildWhatsAppUrl(summary())} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              Open WhatsApp
            </a>
            <button type="button" className="btn btn--secondary" onClick={handleCopy}>
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy the summary'}
            </button>
          </div>
          <div className="handoff__recipients">
            <p>
              Send it to <code>{CONTACT.email}</code>, or call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
            </p>
            <label className="t-caption" htmlFor="message-summary">
              Your message, as it will be sent
            </label>
            <textarea className="handoff__summary" id="message-summary" readOnly value={summary()} rows={6} />
          </div>
        </div>
      ) : null}

      <p className="t-caption" style={{ marginTop: 'var(--s-lg)' }}>
        Need a price rather than a conversation? Use the <Link to="/quote">quote request</Link> — it asks for the cargo details we
        need to quote.
      </p>
    </form>
  );
}
