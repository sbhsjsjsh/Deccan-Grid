import { NextRequest, NextResponse } from 'next/server';
import {
  claimInitialAdminPassword,
  issueAdminSessionToken,
} from '@/lib/admin-auth';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { password?: unknown };
    const password = typeof body.password === 'string' ? body.password : '';

    const result = claimInitialAdminPassword(password);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error || 'Could not initialize admin password.' },
        { status: 400 }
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
        status: 201,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid setup request.' },
      { status: 400 }
    );
  }
}
