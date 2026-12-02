import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import ActionLink from '../components/ActionLink';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ profile, onNotify }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const emailAddress = profile.social.email.address.trim();
  const endpoint = profile.contactForm.endpoint.trim();

  const validate = () => {
    const nextErrors = {};
    if (!formValues.name.trim() || formValues.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formValues.email.trim() || !EMAIL_PATTERN.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formValues.subject.trim() || formValues.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `Name: ${formValues.name.trim()}\nEmail: ${formValues.email.trim()}\nSubject: ${formValues.subject.trim()}\n\n${formValues.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      if (onNotify) {
        onNotify('Message text copied to clipboard.');
      }
    } catch {
      if (onNotify) {
        onNotify('Could not access clipboard automatically. Please copy the text manually.');
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    if (!endpoint) {
      setStatus({
        type: 'unconfigured',
        text: 'Your message passed validation, but no email backend or form endpoint is connected yet. Add a Formspree/Web3Forms endpoint in src/data/profile.js to enable direct submissions, or copy your message below.',
      });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending your message...' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          subject: formValues.subject.trim(),
          message: formValues.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been delivered successfully.',
      });
      setFormValues(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to send right now. Please try again later or reach out directly via the links on the left.',
      });
    }
  };

  const mailtoDraft = emailAddress
    ? `mailto:${emailAddress}?subject=${encodeURIComponent(
        formValues.subject.trim()
      )}&body=${encodeURIComponent(
        `From: ${formValues.name.trim()} (${formValues.email.trim()})\n\n${formValues.message.trim()}`
      )}`
    : '';

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="contact-heading"
            eyebrow="Contact"
            title="Let's Connect"
            subtitle="Reach out to discuss software engineering roles, AI projects, or full-stack collaboration."
          />
        </Reveal>

        <div className="contact-grid">
          <Reveal className="glass-card contact-info-card">
            <div>
              <h3 className="project-title" style={{ fontSize: '1.25rem', marginBottom: '0.45rem' }}>
                Direct Channels
              </h3>
              <p className="skill-card-desc">
                Reach out directly via email or connect through LinkedIn and GitHub.
              </p>
            </div>

            <div className="contact-channel-list">
              <ActionLink
                url={emailAddress ? `mailto:${emailAddress}` : ''}
                className="contact-channel"
                ariaLabel="Professional email"
                unconfiguredHint="Configure your email address in src/data/profile.js."
                onNotify={onNotify}
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <p className="contact-channel-label">Professional Email</p>
                    <p className="contact-channel-value">
                      {profile.social.email.display ||
                        emailAddress ||
                        profile.social.email.placeholder}
                    </p>
                  </div>
                </div>
                <ExternalLink size={16} color="#94a3b8" aria-hidden="true" />
              </ActionLink>

              <ActionLink
                url={profile.social.linkedin.url}
                className="contact-channel"
                ariaLabel="LinkedIn profile"
                unconfiguredHint="Configure your LinkedIn URL in src/data/profile.js."
                onNotify={onNotify}
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Linkedin size={18} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <p className="contact-channel-label">LinkedIn</p>
                    <p className="contact-channel-value">
                      {profile.social.linkedin.display ||
                        profile.social.linkedin.url ||
                        profile.social.linkedin.placeholder}
                    </p>
                  </div>
                </div>
                <ExternalLink size={16} color="#94a3b8" aria-hidden="true" />
              </ActionLink>

              <ActionLink
                url={profile.social.github.url}
                className="contact-channel"
                ariaLabel="GitHub profile"
                unconfiguredHint="Configure your GitHub URL in src/data/profile.js."
                onNotify={onNotify}
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Github size={18} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <p className="contact-channel-label">GitHub</p>
                    <p className="contact-channel-value">
                      {profile.social.github.display ||
                        profile.social.github.url ||
                        profile.social.github.placeholder}
                    </p>
                  </div>
                </div>
                <ExternalLink size={16} color="#94a3b8" aria-hidden="true" />
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={1} className="glass-card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formValues.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formValues.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project inquiry or collaboration"
                  value={formValues.subject}
                  onChange={handleChange}
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <span id="contact-subject-error" className="form-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message..."
                  value={formValues.message}
                  onChange={handleChange}
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className="form-error">
                    {errors.message}
                  </span>
                )}
              </div>

              {status.type === 'success' && (
                <div className="form-status-banner form-status-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="form-status-banner form-status-error" role="alert">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="form-status-banner form-status-warning" role="status">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <p>{status.text}</p>
                    <div className="form-fallback-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={handleCopyMessage}
                      >
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy Message</span>
                      </button>

                      {mailtoDraft && (
                        <a href={mailtoDraft} className="btn btn-ghost btn-sm">
                          <Mail size={14} aria-hidden="true" />
                          <span>Open Email App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.type === 'loading'}
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 size={16} aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
