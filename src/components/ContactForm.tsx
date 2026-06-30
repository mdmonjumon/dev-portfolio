'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    // Client-side validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form.');
      }

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully! Thank you.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-content/10 w-full">
      <div className="card-body p-6 sm:p-8">
        <h3 className="card-title text-2xl font-bold mb-4 text-base-content justify-center md:justify-start">
          Send a Message
        </h3>

        {status.type === 'success' ? (
          <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
            <CheckCircle2 className="h-16 w-16 text-success mb-4" />
            <h4 className="text-xl font-bold text-success">Message Sent!</h4>
            <p className="text-base-content/70 mt-2 max-w-sm">
              {status.message}
            </p>
            <button
              onClick={() => setStatus({ type: null, message: '' })}
              className="btn btn-outline btn-sm btn-primary mt-6"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {status.type === 'error' && (
              <div className="alert alert-error text-sm py-3 px-4 shadow-sm flex items-start gap-2">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{status.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="form-control">
                <label htmlFor="contact-name" className="label">
                  <span className="label-text font-semibold">Your Name</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="input input-bordered w-full focus:input-primary"
                  required
                />
              </div>

              {/* Email */}
              <div className="form-control">
                <label htmlFor="contact-email" className="label">
                  <span className="label-text font-semibold">Email Address</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="input input-bordered w-full focus:input-primary"
                  required
                />
              </div>
            </div>

            {/* Subject */}
            <div className="form-control">
              <label htmlFor="contact-subject" className="label">
                <span className="label-text font-semibold">Subject</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Collaboration, Project Quote, Job Opportunity..."
                className="input input-bordered w-full focus:input-primary"
                required
              />
            </div>

            {/* Message */}
            <div className="form-control">
              <label htmlFor="contact-message" className="label">
                <span className="label-text font-semibold">Message</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, query, or proposal..."
                className="textarea textarea-bordered h-32 w-full focus:textarea-primary"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="form-control pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full gap-2 transition-transform active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
