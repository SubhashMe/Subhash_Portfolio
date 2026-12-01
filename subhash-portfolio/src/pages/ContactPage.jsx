import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';
import { ErrorState, LoadingState } from '../components/StateFeedback';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setStatus('success');
      setForm(INITIAL_FORM);
      setErrors({});
    }, 400);
  };

  return (
    <div className="container page-container">
      <div className="page-header">
        <h1 className="page-title">
          <Mail size={26} />
          Contact
        </h1>
        <p className="page-subtitle">
          Reach out for full-stack development roles, project collaborations, or technical inquiries.
        </p>
      </div>

      <div className="contact-grid">
        <div className="info-card contact-info">
          <h2 className="contact-card-title">Direct Contact</h2>
          <div className="contact-list">
            <div className="contact-item">
              <MapPin size={18} />
              <div>
                <p className="contact-label">Location</p>
                <p className="contact-value">{PROFILE.location}</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={18} />
              <div>
                <p className="contact-label">Phone</p>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-value">
                  {PROFILE.phone}
                </a>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={18} />
              <div>
                <p className="contact-label">Email</p>
                <a href={`mailto:${PROFILE.email}`} className="contact-value">
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <GitHubIcon size={16} />
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <LinkedInIcon size={16} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="info-card">
          <h2 className="contact-card-title">Send a Message</h2>

          {status === 'submitting' && <LoadingState message="Sending your message..." />}

          {status === 'error' && (
            <ErrorState
              message="Unable to send message right now. Please try again."
              onRetry={() => setStatus('idle')}
            />
          )}

          {status === 'success' && (
            <div className="state-box state-success" role="status">
              <CheckCircle2 size={28} />
              <p className="state-title">Message sent successfully</p>
              <p className="state-desc">
                Thank you for reaching out. Subhash will get back to you soon.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setStatus('idle')}
              >
                Send Another Message
              </button>
            </div>
          )}

          {status === 'idle' && (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Full-Stack Developer Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <p className="form-error">{errors.subject}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
