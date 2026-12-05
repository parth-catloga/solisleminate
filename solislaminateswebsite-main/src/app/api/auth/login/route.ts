import { NextResponse } from 'next/server';
import { visitorHeaders } from '@/lib/visitorHeaders';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:4000';

        // Proxy the request to the backend
        const backendRes = await fetch(`${BACKEND_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Pass on the visitor's IP so the login attempt limit is per visitor
                ...visitorHeaders(request),
            },
            body: JSON.stringify(body),
        });

        const data = await backendRes.json();

        if (!backendRes.ok) {
            return NextResponse.json(
                { success: false, message: data.message || 'Login failed' },
                { status: backendRes.status }
            );
        }

        const response = NextResponse.json(
            { success: true, message: 'Logged in successfully', user: data.data?.user },
            { status: 200 }
        );

        // Access Token from backend response
        const { accessToken } = data.data || {};

        if (accessToken) {
            // Set the auth cookie
            response.cookies.set({
                name: 'auth_token',
                value: accessToken,
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 60 * 60 * 24, // 1 day
                path: '/',
            });
        }

        return response;

    } catch (error) {
        console.error('Login proxy error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error' },
            { status: 500 }
        );
    }
}
