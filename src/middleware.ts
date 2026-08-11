import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'elevane-super-secret-jwt-key-2026-luxury-perfume-house'
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('elevane_session')?.value;

  let session: { userId: string; email: string; role: string } | null = null;
  if (token) {
    try {
      const verified = await jwtVerify(token, SECRET_KEY);
      session = verified.payload as { userId: string; email: string; role: string };
    } catch {
      session = null;
    }
  }

  // Admin routes protection
  if (pathname.startsWith('/admin')) {
    if (!session || session.role !== 'ADMIN') {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Account routes protection
  if (pathname.startsWith('/account')) {
    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Guest-only auth routes (e.g. redirect away from /login if logged in)
  if ((pathname === '/login' || pathname === '/signup') && session) {
    return NextResponse.redirect(new URL(session.role === 'ADMIN' ? '/admin' : '/account', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/account/:path*', '/login', '/signup'],
};
