'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { SeoFaq } from '@/lib/seo-types';

export default function SeoFaqAccordion({ faqs }: { faqs: SeoFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {faqs.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question} className="py-4">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left font-display text-base font-semibold text-slate-950 hover:text-blue-700 transition-colors"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-blue-700' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="pt-2.5 pr-8 text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
