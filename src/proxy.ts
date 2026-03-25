import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
  const session = request.cookies.get('session')?.value;
  const path = request.nextUrl.pathname;

  // Define public routes that do not require authentication
  const isPublicRoute = path === '/login' || path === '/signup' || path.startsWith('/api/auth');

  // If the user does not have a session cookie and is trying to access a protected route
  if (!session && !isPublicRoute) {
    // Redirect unauthenticated users to the login page
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If the user is authenticated and tries to access login/signup, redirect to home
  if (session && isPublicRoute && !path.startsWith('/api/auth')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware to all routes except Next.js static assets and images
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
