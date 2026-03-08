import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/navigation';
import { NextRequest, NextResponse } from 'next/server';

const handleI18nRouting = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  console.log('[Middleware] 🔵 Incoming request:', request.nextUrl.pathname);
  console.log('[Middleware] 🔵 Full URL:', request.url);
  console.log('[Middleware] 🔵 Headers locale:', request.headers.get('x-next-intl-locale'));

  const response = handleI18nRouting(request);

  console.log('[Middleware] 🟢 Response status:', response.status);
  console.log('[Middleware] 🟢 Response headers locale:', response.headers.get('x-next-intl-locale'));

  return response;
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
