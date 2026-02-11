import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    try {
        const run = await prisma.testRun.findUnique({
            where: { id: params.id },
            include: {
                executions: {
                    include: { testCase: true },
                    orderBy: { testCase: { priority: 'asc' } }
                }
            }
        })
        return NextResponse.json({ run })
    } catch (e) {
        return NextResponse.json({ error: 'Run not found' }, { status: 404 })
    }
}
