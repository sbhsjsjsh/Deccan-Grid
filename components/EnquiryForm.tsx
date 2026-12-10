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
  heading = 'Request a Free Quote',
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('Business Website Design');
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

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: '',
          businessType,
          area: defaultArea,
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
        setMessage('');
      }
    } catch {
      setError('Network error. Please try again or call our studio.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-slate-950">
              Enquiry received
            </h3>
            <p className="text-sm text-slate-600">
              Our Shivajinagar team will reply with a clear quote within 4 business hours.
            </p>
          </div>
        </div>
        <div className="pt-1 flex flex-wrap items-center gap-4 text-sm">
          <button
            type="button"
            onClick={() => setSubmittedId(null)}
            className="font-medium text-blue-700 hover:text-blue-800 underline underline-offset-4"
          >
            Send another message
          </button>
          <a
            href={`tel:${SITE_CONFIG.phoneHref}`}
            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950"
          >
            <PhoneCall className="w-4 h-4" />
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-slate-200 rounded-lg ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      } space-y-4`}
      noValidate
    >
      <div className="space-y-1">
        <h3 className="font-display text-lg font-semibold text-slate-950">
          {heading}
        </h3>
        <p className="text-xs text-slate-500">
          Direct reply from our Lady Curzon Road, Shivajinagar studio.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`name-${sourceSlug}`} className="block text-xs font-medium text-slate-700 mb-1">
            Your Name *
          </label>
          <input
            id={`name-${sourceSlug}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
        <div>
          <label htmlFor={`phone-${sourceSlug}`} className="block text-xs font-medium text-slate-700 mb-1">
            Phone / WhatsApp *
          </label>
          <input
            id={`phone-${sourceSlug}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 XXXXX"
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`service-${sourceSlug}`} className="block text-xs font-medium text-slate-700 mb-1">
          What do you need?
        </label>
        <select
          id={`service-${sourceSlug}`}
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
        >
          <option>Business Website Design</option>
          <option>E-Commerce / Online Store</option>
          <option>Shivajinagar Local SEO &amp; Google Maps</option>
          <option>Website Redesign &amp; Speed Fix</option>
          <option>Free Website &amp; SEO Review</option>
        </select>
      </div>

      <div>
        <label htmlFor={`message-${sourceSlug}`} className="block text-xs font-medium text-slate-700 mb-1">
          Short Note (Optional)
        </label>
        <textarea
          id={`message-${sourceSlug}`}
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your shop, clinic, or business..."
          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <span>{submitting ? 'Sending...' : 'Request Quote'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            `Hi DeccanGrid Studio, I need a website quote for my business in ${defaultArea}.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-slate-600 hover:text-slate-950 underline underline-offset-4 whitespace-nowrap"
        >
          Message on WhatsApp
        </a>
      </div>
    </form>
  );
}
