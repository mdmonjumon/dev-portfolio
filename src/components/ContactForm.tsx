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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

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
    <div 
      onMouseMove={handleMouseMove}
      className="bento-card w-full relative group"
    >
      <div className="card-body p-6 sm:p-8 relative z-10">
        <h3 className="card-title text-2xl font-bold mb-4 text-white text-glow-indigo justify-center md:justify-start">
          Send a Message
        </h3>

        {status.type === 'success' ? (
          <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
            <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4" />
            <h4 className="text-xl font-bold text-emerald-400">Message Sent!</h4>
            <p className="text-zinc-400 mt-2 max-w-sm">
              {status.message}
            </p>
            <button
              onClick={() => setStatus({ type: null, message: '' })}
              className="btn btn-outline btn-sm border-white/10 text-zinc-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 mt-6 transition-all duration-300"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {status.type === 'error' && (
              <div className="alert alert-error text-sm py-3 px-4 shadow-sm flex items-start gap-2 bg-red-950/40 border border-red-500/20 text-red-200">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{status.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="form-control">
                <label htmlFor="contact-name" className="label">
                  <span className="label-text font-semibold text-zinc-400">Your Name</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="input w-full bg-slate-950/40 border border-white/5 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                  required
                />
              </div>

              {/* Email */}
              <div className="form-control">
                <label htmlFor="contact-email" className="label">
                  <span className="label-text font-semibold text-zinc-400">Email Address</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="input w-full bg-slate-950/40 border border-white/5 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* Subject */}
            <div className="form-control">
              <label htmlFor="contact-subject" className="label">
                <span className="label-text font-semibold text-zinc-400">Subject</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Collaboration, Project Proposal..."
                className="input w-full bg-slate-950/40 border border-white/5 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                required
              />
            </div>

            {/* Message */}
            <div className="form-control">
              <label htmlFor="contact-message" className="label">
                <span className="label-text font-semibold text-zinc-400">Message</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your query or proposal..."
                className="textarea h-32 w-full bg-slate-950/40 border border-white/5 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="form-control pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn w-full gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:brightness-110 border-none text-white font-bold transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-indigo-500/25 cursor-pointer"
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
