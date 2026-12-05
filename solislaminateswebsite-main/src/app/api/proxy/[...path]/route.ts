import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { visitorHeaders } from '@/lib/visitorHeaders';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:4000';

async function handler(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path } = await params;
    const pathString = path.join('/');
    const url = `${BACKEND_URL}/api/${pathString}${request.nextUrl.search}`;

    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    const headers: HeadersInit = {
        // We do NOT set Content-Type here if it's multipart, because fetch will set it with boundary
    };

    // If it's NOT multipart, we probably want JSON. 
    // If client sends JSON, Content-Type is application/json. 
    // We should copy the Content-Type from the incoming request.
    const contentType = request.headers.get('content-type');
    if (contentType) {
        headers['Content-Type'] = contentType;
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // Pass on the visitor's IP so the backend's rate limit is per visitor
    Object.assign(headers, visitorHeaders(request));

    try {
        let body: BodyInit | undefined;

        if (request.method !== 'GET' && request.method !== 'HEAD') {
            // If multipart, we need to pass the body as ArrayBuffer or Blob
            // Note: NextRequest body is a ReadableStream. `fetch` accepts ReadableStream.
            // If multipart, we MUST delete Content-Type to let fetch set the boundary
            // However, we populated `headers` from `request.headers` which includes Content-Type.
            // We need to make sure we don't pass 'Content-Type' if we are sending a FormData body (via blob/stream bypass).

            if (contentType?.includes('multipart/form-data')) {
                // We need to remove Content-Type from the headers object we pass to fetch
                // casting to any to allow deletion if strict typing complains
                (headers as any)['Content-Type'] = undefined;
                delete (headers as any)['content-type']; // handles casing

                // Important: When we read body as stream/blob, we pass it to fetch.
                // fetch will automagically set Content-Type with boundary if the body is FormData.
                // But wait, `request.body` is a ReadableStream. Passing it directly does NOT tell fetch it's multipart.
                // The browser client sent multipart. The proxy receives a stream.
                // The `contentType` variable holds the ORIGINAL Content-Type (with boundary).
                // If we pass the stream, we MUST PASS THE ORIGINAL CONTENT-TYPE HEADER too!
                // Previously I said delete it. That was wrong for a PROXY.
                // If we are constructing new FormData, we delete it.
                // If we are piping a stream, we MUST KEEP the boundary.

                // Let's REVERT the deletion logic and ensure we forward the exact Content-Type header from the client.
                headers['Content-Type'] = contentType;

                body = request.body as any;
            } else if (request.method !== 'GET' && request.method !== 'HEAD') {
                body = await request.text();
            }
        }

        const response = await fetch(url, {
            method: request.method,
            headers,
            body,
            cache: 'no-store',
            duplex: 'half', // Required for Node fetch with body stream
        } as any);

        const data = await response.json().catch(() => ({}));

        return NextResponse.json(data, {
            status: response.status,
            statusText: response.statusText,
        });

    } catch (error) {
        console.error(`Proxy Error [${request.method} ${url}]:`, error);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const PATCH = handler;
