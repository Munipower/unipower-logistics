import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import FormField from './FormField';
import { CONTACT } from '../../data/company';
import { DESTINATIONS_NOT_SHOWN } from '../../data/network';
import { EMAIL_PATTERN, buildLeadBody, buildMailtoUrl, buildWhatsAppUrl, copyToClipboard } from '../../utils/lead';
import { trackEvent } from '../../utils/analytics';
import '../sections/sections.css';

const CARGO_TYPES = [
  'General cargo',
  'Electronics',
  'Lithium batteries or dangerous goods',
  'Solar or energy storage equipment',
  'Oversized or project cargo',
  'Frozen or temperature-controlled food',
  'Other cargo type',
];

const SERVICE_MODES = [
  'Sea freight — full container (FCL)',
  'Sea freight — less than container (LCL)',
  'China–Europe rail freight',
  'Air freight',
  'China–Europe full truck load',
  'Express with DHL, FedEx or UPS',
  'Warehousing or Amazon FBA delivery only',
  'Not sure yet — please advise',
];

const DELIVERY_TERMS = ['DDP — you handle the duty and taxes', 'DDU — we keep the duty and taxes', 'Not sure yet — please advise'];

const REPLY_CHANNELS = ['Email', 'WhatsApp', 'Telephone'];

const REQUIRED = ['name', 'email', 'cargoType', 'destinationCountry', 'serviceMode', 'deliveryTerms'];

const EMPTY = {
  name: '',
  company: '',
  email: '',
  phone: '',
  replyChannel: '',
  cargoType: '',
  originCity: '',
  destinationCountry: '',
  destinationAddress: '',
  weight: '',
  cartons: '',
  readyDate: '',
  serviceMode: '',
  deliveryTerms: '',
  fba: false,
  labelling: false,
  warehousing: false,
  message: '',
};

const LABELS = {
  name: 'your name',
  email: 'your email address',
  cargoType: 'the cargo type',
  destinationCountry: 'the destination country',
  serviceMode: 'the service you need',
  deliveryTerms: 'whether you want DDU or DDP',
};

function validateField(key, values) {
  if (!REQUIRED.includes(key)) return undefined;
  if (!String(values[key]).trim()) return `Please give us ${LABELS[key]}.`;
  if (key === 'email' && !EMAIL_PATTERN.test(values.email.trim())) {
    return 'That email address does not look complete — please check it.';
  }
  return undefined;
}

export default function QuoteForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [notice, setNotice] = useState(null);
  const [copied, setCopied] = useState(false);
  const summaryRef = useRef(null);
  const formRef = useRef(null);

  /** Re-validates a field only once it already carries an error, so nothing fires on the first keystroke. */
  const setValue = (key) => (value) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (!(key in errors)) return;
    const message = validateField(key, next);
    setErrors((current) => {
      const updated = { ...current };
      if (message) updated[key] = message;
      else delete updated[key];
      return updated;
    });
  };

  const handleBlur = (key) => () => {
    if (!touched[key]) setTouched((current) => ({ ...current, [key]: true }));
    const message = validateField(key, values);
    setErrors((current) => {
      const updated = { ...current };
      if (message) updated[key] = message;
      else if (key in updated) delete updated[key];
      return updated;
    });
  };

  const rows = useMemo(
    () => [
      ['Name', values.name],
      ['Company', values.company],
      ['Email', values.email],
      ['Phone', values.phone],
      ['Preferred reply channel', values.replyChannel],
      ['Cargo type', values.cargoType],
      ['Origin city in China', values.originCity],
      ['Destination country', values.destinationCountry],
      ['Destination address or postcode', values.destinationAddress],
      ['Weight or volume', values.weight],
      ['Cartons', values.cartons],
      ['Cargo ready date', values.readyDate],
      ['Service needed', values.serviceMode],
      ['Delivery terms', values.deliveryTerms],
      ['Amazon FBA delivery', values.fba ? 'Yes' : ''],
      ['Labelling or palletising needed', values.labelling ? 'Yes' : ''],
      ['Warehousing needed', values.warehousing ? 'Yes' : ''],
      ['Notes', values.message],
    ],
    [values]
  );

  const summary = () => buildLeadBody(rows);

  const completed = REQUIRED.filter((key) => String(values[key]).trim()).length;
  const progress = Math.round((completed / REQUIRED.length) * 100);

  const submit = (channel) => (event) => {
    event.preventDefault();
    const nextErrors = {};
    REQUIRED.forEach((key) => {
      const message = validateField(key, values);
      if (message) nextErrors[key] = message;
    });
    setTouched(Object.fromEntries(REQUIRED.map((key) => [key, true])));
    setErrors(nextErrors);
    setCopied(false);

    if (Object.keys(nextErrors).length) {
      setNotice(null);
      summaryRef.current?.focus();
      return;
    }

    trackEvent('generate_lead', {
      form: 'quote',
      channel,
      service_mode: values.serviceMode,
      destination_country: values.destinationCountry,
      delivery_terms: values.deliveryTerms,
    });

    if (channel === 'email') {
      window.location.href = buildMailtoUrl('Freight quote request — Uni Power Logistics', summary());
    } else {
      window.open(buildWhatsAppUrl(summary()), '_blank', 'noopener');
    }
    setNotice(channel);
  };

  const handleCopy = async () => setCopied(await copyToClipboard(summary()));
  const errorKeys = Object.keys(errors);

  return (
    <form ref={formRef} onSubmit={submit('email')} noValidate data-component="quote-form">
      <div className="progress-rail" role="presentation">
        <div className="progress-rail__fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="t-caption" aria-live="polite">
        {completed} of {REQUIRED.length} required details given
      </p>

      {errorKeys.length ? (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} style={{ marginTop: 'var(--s-lg)' }}>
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

      <fieldset className="form-fieldset" style={{ marginTop: 'var(--s-xl)' }}>
        <legend className="t-heading-md form-fieldset__legend">Contact details</legend>
        <p className="form-fieldset__hint">Who we should reply to, and how.</p>
        <div className="form-grid">
          <FormField id="name" label="Your name" value={values.name} onChange={setValue('name')} onBlur={handleBlur('name')} required autoComplete="name" error={errors.name} />
          <FormField id="company" label="Company" value={values.company} onChange={setValue('company')} onBlur={handleBlur('company')} optional autoComplete="organization" />
          <FormField id="email" label="Business email" type="email" value={values.email} onChange={setValue('email')} onBlur={handleBlur('email')} required autoComplete="email" error={errors.email} />
          <FormField id="phone" label="Phone / WhatsApp" type="tel" value={values.phone} onChange={setValue('phone')} onBlur={handleBlur('phone')} optional autoComplete="tel" help="Include the country code if you would like a WhatsApp reply." />
          <FormField
            id="replyChannel"
            label="How should we reply?"
            type="select"
            value={values.replyChannel}
            onChange={setValue('replyChannel')}
            onBlur={handleBlur('replyChannel')}
            options={REPLY_CHANNELS.map((channel) => ({ value: channel, label: channel }))}
            optional
            full
          />
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="t-heading-md form-fieldset__legend">Cargo and route</legend>
        <p className="form-fieldset__hint">What is moving, from where, to where, and when.</p>
        <div className="form-grid">
          <FormField
            id="cargoType"
            label="Cargo type"
            type="select"
            value={values.cargoType}
            onChange={setValue('cargoType')}
            onBlur={handleBlur('cargoType')}
            options={CARGO_TYPES.map((type) => ({ value: type, label: type }))}
            required
            error={errors.cargoType}
          />
          <FormField id="originCity" label="Origin city in China" value={values.originCity} onChange={setValue('originCity')} onBlur={handleBlur('originCity')} optional help="Where we collect the cargo, if you know it yet." />
          <FormField
            id="destinationCountry"
            label="Destination country"
            type="select"
            value={values.destinationCountry}
            onChange={setValue('destinationCountry')}
            onBlur={handleBlur('destinationCountry')}
            options={[...DESTINATIONS_NOT_SHOWN, 'Another destination'].map((country) => ({ value: country, label: country }))}
            required
            error={errors.destinationCountry}
          />
          <FormField id="destinationAddress" label="Destination address or postcode" value={values.destinationAddress} onChange={setValue('destinationAddress')} onBlur={handleBlur('destinationAddress')} optional />
          <FormField id="weight" label="Weight or volume" value={values.weight} onChange={setValue('weight')} onBlur={handleBlur('weight')} optional help="For example 480 kg, or 3.2 CBM." />
          <FormField id="cartons" label="Cartons or pieces" value={values.cartons} onChange={setValue('cartons')} onBlur={handleBlur('cartons')} optional help="For example 12 cartons on 1 pallet." />
          <FormField id="readyDate" label="Cargo ready date" type="date" value={values.readyDate} onChange={setValue('readyDate')} onBlur={handleBlur('readyDate')} optional />
          <FormField
            id="serviceMode"
            label="Service needed"
            type="select"
            value={values.serviceMode}
            onChange={setValue('serviceMode')}
            onBlur={handleBlur('serviceMode')}
            options={SERVICE_MODES.map((mode) => ({ value: mode, label: mode }))}
            required
            error={errors.serviceMode}
          />
          <FormField
            id="deliveryTerms"
            label="Delivery terms"
            type="select"
            value={values.deliveryTerms}
            onChange={setValue('deliveryTerms')}
            onBlur={handleBlur('deliveryTerms')}
            options={DELIVERY_TERMS.map((term) => ({ value: term, label: term }))}
            required
            error={errors.deliveryTerms}
            full
          />
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="t-heading-md form-fieldset__legend">Service requirements</legend>
        <p className="form-fieldset__hint">Anything that changes how the cargo is handled.</p>
        <div className="form-grid">
          <FormField
            id="message"
            label="Anything else we should know"
            type="textarea"
            value={values.message}
            onChange={setValue('message')}
            onBlur={handleBlur('message')}
            optional
            full
          />
        </div>

        <div style={{ marginTop: 'var(--s-lg)' }}>
          <label className="checkbox">
            <input type="checkbox" checked={values.fba} onChange={(event) => setValue('fba')(event.target.checked)} />
            This shipment is going to an Amazon FBA warehouse
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={values.labelling} onChange={(event) => setValue('labelling')(event.target.checked)} />
            We need labelling, palletising or repacking
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={values.warehousing} onChange={(event) => setValue('warehousing')(event.target.checked)} />
            We need storage in China or overseas before the main leg
          </label>
        </div>
      </fieldset>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary">
          <Mail size={18} aria-hidden="true" />
          Compose the request in my email app
        </button>
        <button type="button" className="btn btn--whatsapp" onClick={submit('whatsapp')}>
          <MessageCircle size={18} aria-hidden="true" />
          Compose in WhatsApp
        </button>
      </div>

      {notice ? (
        <div className="handoff" data-component="form-handoff">
          <p className="t-heading-sm">
            {notice === 'email' ? 'Your request is ready in your email app' : 'Your request is ready in WhatsApp'}
          </p>
          <p className="t-body-sm t-muted" style={{ marginTop: 'var(--s-xs)' }}>
            This website does not store or send anything. The request reaches us when you press send in your own email client or
            WhatsApp — so please review it there before sending.
          </p>

          <div className="handoff__actions">
            <a className="btn btn--primary" href={buildMailtoUrl('Freight quote request — Uni Power Logistics', summary())}>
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
              Send it to <code>{CONTACT.email}</code> or <code>{CONTACT.emailAlt}</code>, or call{' '}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
            </p>
            <label className="t-caption" htmlFor="quote-summary">
              Your request, as it will be sent
            </label>
            <textarea className="handoff__summary" id="quote-summary" readOnly value={summary()} rows={8} />
          </div>
        </div>
      ) : null}

      <p className="t-caption" style={{ marginTop: 'var(--s-lg)' }}>
        Prefer to talk first? WhatsApp <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">{CONTACT.whatsappDisplay}</a> — or read the{' '}
        <Link to="/faq">frequently asked questions</Link> before you send.
      </p>
    </form>
  );
}
