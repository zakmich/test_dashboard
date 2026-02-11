import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { verifySession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
    const cookieHeader = request.headers.get('cookie')

    if (!cookieHeader) {
        return NextResponse.json({ user: null }, { status: 200 })
    }

    // Parse cookie properly or just let verifySession handle token from wherever?
    // Actually verifySession takes token string. helper to parse from request/headers needed
    // But middleware already validated? Middleware validates access, but here we want user info.

    // Quick parse for 'session='
    const sessionToken = cookieHeader.split('; ').find(row => row.startsWith('session='))?.split('=')[1]

    if (!sessionToken) {
        return NextResponse.json({ user: null }, { status: 200 })
    }

    const payload = await verifySession(sessionToken)

    if (!payload) {
        return NextResponse.json({ user: null }, { status: 200 })
    }

    // Fetch full user details if needed, or just return payload info
    // Payload has { id, email, role, name }
    return NextResponse.json({ user: payload })
}
