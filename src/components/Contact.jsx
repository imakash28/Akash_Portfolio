import React, { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { trackContactSubmit, trackGithubClick, trackLinkedinClick } from '../lib/analytics';

// Web3Forms (https://web3forms.com) delivers submissions to the inbox linked to this access key.
// The key is designed to be public; it only allows sending to that one inbox.
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const REASONS = ['Job Opportunity', 'Freelance Project', 'Collaboration', 'General Query'];
const EMPTY_FORM = { name: '', email: '', phone: '', reason: REASONS[0], message: '', botcheck: false };
const TOAST_OPTS = { position: 'top-right', autoClose: 5000, hideProgressBar: false, closeOnClick: true, pauseOnHover: true, draggable: true };
const inputClass =
  'w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring';

const Contact = ({ profile }) => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!WEB3FORMS_ACCESS_KEY) {
      toast.error(`The contact form isn't configured yet. Please email me at ${profile.social.email}.`, TOAST_OPTS);
      return;
    }
    setIsSubmitting(true);
    try {
      const { name, email, phone, reason, message, botcheck } = formData;
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio contact: ${reason} from ${name}`,
          from_name: 'Akash Portfolio',
          replyto: email,
          name,
          email,
          phone: phone || 'Not provided',
          reason,
          message,
          botcheck,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        trackContactSubmit(reason);
        toast.success('Thank you for your message! I will get back to you soon.', TOAST_OPTS);
        setFormData(EMPTY_FORM);
      } else {
        throw new Error(result.message || 'Failed to submit form');
      }
    } catch {
      toast.error(`Sorry, your message couldn't be sent. Please try again or email me at ${profile.social.email}.`, TOAST_OPTS);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-foreground/[0.02]">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Contact Me</h2>
        </div>

        <div className="flex flex-wrap gap-10">
          <div className="flex-1 min-w-[280px]">
            <ToastContainer />
            <h3 className="text-xl font-semibold">Get In Touch</h3>
            <p className="text-muted-foreground mt-2">Feel free to contact me for any work or suggestions below.</p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-primary" />
                <a href={`mailto:${profile.social.email}`} className="hover:text-primary transition-colors">
                  {profile.social.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaLinkedin className="text-primary" />
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLinkedinClick('Contact Section')}
                  className="hover:text-primary transition-colors"
                >
                  {profile.social.linkedin.replace('https://www.', '')}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaGithub className="text-primary" />
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGithubClick('Contact Section')}
                  className="hover:text-primary transition-colors"
                >
                  {profile.social.github.replace('https://', '')}
                </a>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-[280px]">
            <form className="rounded-md border border-border bg-card p-5 shadow-sm" onSubmit={handleSubmit}>
              {/* Honeypot: hidden from people, bots that tick it are rejected by Web3Forms */}
              <input
                type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }}
                tabIndex={-1} autoComplete="off" checked={formData.botcheck} onChange={handleChange}
              />
              <div className="mb-4">
                <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
                <input
                  type="text" id="name" name="name" autoComplete="name" maxLength={100}
                  className={inputClass}
                  value={formData.name} onChange={handleChange} required placeholder="Your name"
                />
              </div>
              <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
                  <input
                    type="email" id="email" name="email" autoComplete="email" maxLength={150}
                    className={inputClass}
                    value={formData.email} onChange={handleChange} required placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                    Phone <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    type="tel" id="phone" name="phone" autoComplete="tel" inputMode="tel"
                    pattern="\+?[0-9\s\-\(\)]{7,20}" title="Enter a valid phone number, e.g. +91 98765 43210"
                    className={inputClass}
                    value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="reason" className="mb-2 block text-sm font-medium">Reason</label>
                <select id="reason" name="reason" className={inputClass} value={formData.reason} onChange={handleChange}>
                  {REASONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea
                  id="message" name="message" maxLength={5000}
                  className={`${inputClass} min-h-[120px]`}
                  value={formData.message} onChange={handleChange} required placeholder="Your message" rows="5"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
