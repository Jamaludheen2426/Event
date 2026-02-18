import { NextRequest, NextResponse } from 'next/server';

/**
 * API Proxy Route for cross-domain cookie handling
 */

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'https://adminpanel-backend-nd73.onrender.com/api/v1';

async function forwardRequest(request: NextRequest, path: string, method: string) {
    try {
        const strippedPath = path.startsWith('v1/') ? path.slice(3) : path;
        const backendUrl = `${BACKEND_URL}/${strippedPath}`;

        let body: BodyInit | undefined;
        try {
            if (method !== 'GET' && method !== 'HEAD') {
                const contentType = request.headers.get('content-type');
                if (contentType?.includes('application/json')) {
                    body = await request.text();
                } else if (contentType?.includes('multipart/form-data')) {
                    body = await request.formData();
                } else {
                    body = await request.text();
                }
            }
        } catch {
            body = undefined;
        }

        const headers = new Headers(request.headers);
        headers.delete('host');
        headers.delete('connection');
        headers.delete('content-length');

        const backendResponse = await fetch(backendUrl, {
            method,
            headers,
            body: body || undefined,
            credentials: 'include',
        });

        const responseHeaders = new Headers();
        backendResponse.headers.forEach((value, key) => {
            const lowerKey = key.toLowerCase();
            if (!['content-encoding', 'content-length', 'transfer-encoding', 'connection'].includes(lowerKey)) {
                responseHeaders.append(key, value);
            }
        });

        const setCookieHeaders = backendResponse.headers.getSetCookie?.();
        if (setCookieHeaders && setCookieHeaders.length > 0) {
            setCookieHeaders.forEach(cookie => {
                responseHeaders.append('Set-Cookie', cookie);
            });
        }

        const responseData = await backendResponse.arrayBuffer();

        return new NextResponse(responseData, {
            status: backendResponse.status,
            statusText: backendResponse.statusText,
            headers: responseHeaders,
        });
    } catch (error) {
        console.error('[API Proxy Error]', error);
        return NextResponse.json(
            { success: false, message: 'Proxy request failed' },
            { status: 504 }
        );
    }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'GET');
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'POST');
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'PUT');
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'PATCH');
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'DELETE');
}

export async function HEAD(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'HEAD');
}

export async function OPTIONS(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path: pathArray } = await params;
    return forwardRequest(request, pathArray.join('/'), 'OPTIONS');
}
