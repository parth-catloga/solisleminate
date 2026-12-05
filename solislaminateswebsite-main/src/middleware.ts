import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Protect all routes starting with /admin
    if (path.startsWith('/admin')) {
        // Check for auth token
        const token = request.cookies.get('auth_token')?.value;

        // If trying to access login page while logged in, redirect to dashboard
        if (path === '/admin/login' && token) {
            return NextResponse.redirect(new URL('/admin/dashboard', request.url));
        }

        // If trying to access protected admin pages without token, redirect to login
        if (path !== '/admin/login' && !token) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/admin/:path*',
};
