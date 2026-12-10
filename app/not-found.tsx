import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <p className="font-mono text-xs text-slate-500">404 · Page Not Found</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 text-balance">
          This page could not be found
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          The page you are looking for may have moved or been saved as a draft. Explore our Shivajinagar web design services or browse all 120 Bengaluru local SEO guides.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/locations"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 border border-slate-300 hover:border-slate-900 rounded-md"
          >
            <span>Browse All 120 SEO Pages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
