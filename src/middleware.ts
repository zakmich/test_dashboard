import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

export async function middleware(request: NextRequest) {
    const session = request.cookies.get('session')?.value

    // Protected routes pattern
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', request.url))
        }

        // Verify JWT
        try {
            const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'default_secret_please_change')
            await jwtVerify(session, secret)
        } catch (e) {
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/api/auth/me'],
}
