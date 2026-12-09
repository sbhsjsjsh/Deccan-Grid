import { NextRequest, NextResponse } from 'next/server';
import {
  checkLoginRateLimit,
  getAdminAuthStatus,
  issueAdminSessionToken,
  verifyAdminPassword,
} from '@/lib/admin-auth';

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';

  if (!checkLoginRateLimit(clientIp)) {
    return NextResponse.json(
      { ok: false, error: 'Too many sign-in attempts. Please wait 15 minutes.' },
      { status: 429 }
    );
  }

  const status = getAdminAuthStatus();
  if (status.needsSetup) {
    return NextResponse.json(
      { ok: false, error: 'Admin password has not been initialized yet.' },
      { status: 409 }
    );
  }

  try {
    const body = (await req.json()) as { password?: unknown };
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid password. Please try again.' },
        { status: 401 }
      );
    }

    const session = issueAdminSessionToken();
    return NextResponse.json(
      {
        ok: true,
        token: session.token,
        expiresAt: session.expiresAt,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid sign-in payload.' },
      { status: 400 }
    );
  }
}
