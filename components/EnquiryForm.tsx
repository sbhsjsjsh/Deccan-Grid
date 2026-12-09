'use client';

import { useState } from 'react';
import { CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

interface EnquiryFormProps {
  sourceSlug: string;
  defaultArea?: string;
  heading?: string;
  compact?: boolean;
}

export default function EnquiryForm({
  sourceSlug,
  defaultArea = 'Shivajinagar, Bengaluru',
  heading = 'Request a Free Written Quote & Local SEO Check',
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('Business Website Design');
  const [area, setArea] = useState(defaultArea);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          businessType,
          area: area.trim(),
          message: message.trim(),
          sourceSlug,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not send enquiry. Please call us directly.');
      } else {
        setSubmittedId(data.id || 'confirmed');
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError('Network error while submitting. Please try again or call our studio.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              Enquiry Received by Our Shivajinagar Desk
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you for reaching out. A senior developer will review your request and respond with an itemized INR estimate within 4 business hours.
            </p>
            <p className="font-mono text-xs text-slate-500 pt-1">
              Reference: {submittedId}
            </p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setSubmittedId(null)}
            className="text-sm font-medium text-blue-700 hover:text-blue-800 underline underline-offset-4"
          >
            Send another enquiry
          </button>
          <a
            href={`tel:${SITE_CONFIG.phoneHref}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950"
          >
            <PhoneCall className="w-4 h-4" />
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-slate-200 rounded-lg ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      } space-y-5`}
      noValidate
    >
      <div className="space-y-1">
        <h3 className="font-display text-xl font-semibold text-slate-950">
          {heading}
        </h3>
        <p className="text-sm text-slate-600">
          Direct response from our Lady Curzon Road, Shivajinagar team — no outsourced sales scripts.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`name-${sourceSlug}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Your Name *
          </label>
          <input
            id={`name-${sourceSlug}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Imtiyaz Ahmed"
            className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
        <div>
          <label htmlFor={`phone-${sourceSlug}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id={`phone-${sourceSlug}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 XXXXX"
            className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`email-${sourceSlug}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Business Email
          </label>
          <input
            id={`email-${sourceSlug}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.in"
            className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
        <div>
          <label htmlFor={`service-${sourceSlug}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Service Needed
          </label>
          <select
            id={`service-${sourceSlug}`}
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          >
            <option>Business Website Design</option>
            <option>E-Commerce / Online Store</option>
            <option>Shivajinagar Local SEO & Google Maps</option>
            <option>Website Redesign & Speed Upgrade</option>
            <option>Custom Web Application / Portal</option>
            <option>Free Website & SEO Audit</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`area-${sourceSlug}`} className="block text-sm font-medium text-slate-800 mb-1.5">
          Business Neighborhood / Area
        </label>
        <input
          id={`area-${sourceSlug}`}
          type="text"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Shivajinagar, Commercial Street, Infantry Road..."
          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
        />
      </div>

      <div>
        <label htmlFor={`message-${sourceSlug}`} className="block text-sm font-medium text-slate-800 mb-1.5">
          Brief About Your Business & Goal
        </label>
        <textarea
          id={`message-${sourceSlug}`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your shop, clinic, or company, existing website URL (if any), and target timeline..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span>{submitting ? 'Sending Request...' : 'Request Free Quote'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            `Hi DeccanGrid Studio, I would like a website quote for my business in ${area}.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-slate-700 hover:text-slate-950 underline underline-offset-4 whitespace-nowrap"
        >
          Or message on WhatsApp
        </a>
      </div>
    </form>
  );
}
