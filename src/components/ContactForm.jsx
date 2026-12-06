import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ContactForm.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ headingAs = 'h2', id = 'contact' }) {
  const reducedMotion = useReducedMotion();
  const HeadingTag = headingAs;

  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (nextValues) => {
    const nextErrors = {};
    if (!nextValues.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!nextValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(nextValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!nextValues.message.trim() || nextValues.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...values, [name]: value };
    setValues(updated);
    if (errors[name]) {
      const nextErrors = validate(updated);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('Please fix the highlighted fields.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );

    setStatusMessage('Opening your email client...');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const thwipInitial = reducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 24, skewY: 1 };
  const thwipAnimate = { opacity: 1, y: 0, skewY: 0 };

  return (
    <section id={id} className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={thwipInitial}
          whileInView={thwipAnimate}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">05 // CONTACT</span>
          <HeadingTag id="contact-heading" className="comic-heading section-title">
            Get in Touch
          </HeadingTag>
          <p className="section-lead">
            If you want to talk about a project or role, send me a message or reach out directly.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.aside
            className="contact-info comic-panel spider-sense"
            initial={thwipInitial}
            whileInView={thwipAnimate}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-info__group">
              <span className="contact-info__label">LOCATION</span>
              <p className="contact-info__value">{profile.location}</p>
            </div>

            <div className="contact-info__group">
              <span className="contact-info__label">EMAIL</span>
              <a
                href={`mailto:${profile.email}`}
                className="btn btn-primary contact-info__email spider-sense"
              >
                {profile.email}
              </a>
            </div>

            <div className="contact-info__group">
              <span className="contact-info__label">LINKS</span>
              <div className="contact-info__links">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-secondary spider-sense"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-secondary spider-sense"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.aside>

          <motion.form
            className="contact-form comic-panel"
            onSubmit={handleSubmit}
            noValidate
            initial={thwipInitial}
            whileInView={thwipAnimate}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.44, delay: reducedMotion ? 0 : 0.06 }}
          >
            <div className="contact-form__row">
              <div className="contact-field">
                <label htmlFor="contact-name" className="contact-field__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`contact-field__input ${errors.name ? 'has-error' : ''}`}
                />
                {errors.name && (
                  <span id="contact-name-error" className="contact-field__error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email" className="contact-field__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`contact-field__input ${errors.email ? 'has-error' : ''}`}
                />
                {errors.email && (
                  <span id="contact-email-error" className="contact-field__error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message" className="contact-field__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                placeholder="Tell me a bit about what you are working on..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`contact-field__input contact-field__textarea ${
                  errors.message ? 'has-error' : ''
                }`}
              />
              {errors.message && (
                <span id="contact-message-error" className="contact-field__error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="contact-form__footer">
              <button type="submit" className="btn btn-primary spider-sense">
                Send via Email -&gt;
              </button>
              {statusMessage && (
                <p className="contact-form__status" aria-live="polite">
                  {statusMessage}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
