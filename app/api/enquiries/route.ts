import { NextRequest, NextResponse } from 'next/server';
import { addEnquiry } from '@/lib/seo-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const businessType =
      typeof body.businessType === 'string'
        ? body.businessType.trim().slice(0, 120)
        : '₹9,999 All-in-One Realtor Website';
    const area =
      typeof body.area === 'string' && body.area.trim()
        ? body.area.trim().slice(0, 120)
        : 'Real Estate Agency / Realtor';
    const message =
      typeof body.message === 'string' ? body.message.trim().slice(0, 1500) : '';
    const sourceSlug =
      typeof body.sourceSlug === 'string' ? body.sourceSlug.trim().slice(0, 200) : '/';

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid name (2–100 characters).' },
        { status: 400 }
      );
    }

    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const saved = addEnquiry({
      name,
      phone,
      email,
      businessType,
      area,
      message,
      sourceSlug,
    });

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
