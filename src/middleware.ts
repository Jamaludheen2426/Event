import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that don't require authentication
const publicRoutes = [
    '/login',
    '/register',
    '/forgot-password',
];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));
    const token = request.cookies.get('access_token')?.value;

    // Check for auth_pending flag (set by login hook for cross-domain cookie handling)
    const authPendingCookie = request.cookies.get('auth_pending')?.value;
    const isAuthPending = authPendingCookie === 'true';

    // Redirect root to dashboard if logged in, otherwise to login
    if (pathname === '/') {
        if (token || isAuthPending) {
            return NextResponse.next();
        }
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // If accessing public route, allow access
    if (isPublicRoute) {
        // Redirect authenticated users away from auth pages to home
        if ((token || isAuthPending) && (pathname === '/login' || pathname === '/register')) {
            return NextResponse.redirect(new URL('/', request.url));
        }
        return NextResponse.next();
    }

    // If accessing protected route without token → send to login
    if (!token && !isAuthPending) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
    ],
};
