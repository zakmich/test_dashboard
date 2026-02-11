import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifySession } from '@/lib/auth'

export async function GET() {
    try {
        const cases = await prisma.testCase.findMany({
            include: { createdBy: { select: { name: true } } },
            orderBy: { createdAt: 'desc' },
        })
        return NextResponse.json({ cases })
    } catch (e) {
        return NextResponse.json({ error: 'Failed to fetch cases' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const cookieHeader = request.headers.get('cookie')
    const sessionToken = cookieHeader?.split('; ').find(row => row.startsWith('session='))?.split('=')[1]

    if (!sessionToken) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const payload = await verifySession(sessionToken)
    if (!payload) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // RBAC: Check if role is allowed to create (QA_LEAD, TESTER, ADMIN)
    const role = payload.role as string
    if (role === 'VIEWER') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    try {
        const json = await request.json()
        const { title, steps, expectedResult, priority } = json

        const testCase = await prisma.testCase.create({
            data: {
                title,
                steps,
                expectedResult,
                priority,
                userId: payload.id as string,
            }
        })

        return NextResponse.json({ testCase })
    } catch (e) {
        console.error(e)
        return NextResponse.json({ error: 'Error creating case' }, { status: 500 })
    }
}
