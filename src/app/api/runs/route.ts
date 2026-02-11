import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    const runs = await prisma.testRun.findMany({
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { executions: true } } }
    })
    return NextResponse.json({ runs })
}

export async function POST(request: Request) {
    try {
        const { title, includeTags } = await request.json()
        // includeTags could be 'SMOKE', 'ALL', etc.

        // Create Run
        const run = await prisma.testRun.create({
            data: {
                title,
                status: 'ACTIVE',
            }
        })

        // Find cases to add
        // For prototype: If title includes "Smoke", get HIGH priority. Else get all.
        const where = title.toLowerCase().includes('smoke') ? { priority: 'HIGH' } : {}

        const cases = await prisma.testCase.findMany({ where })

        // Create executions
        if (cases.length > 0) {
            await prisma.testExecution.createMany({
                data: cases.map(c => ({
                    runId: run.id,
                    caseId: c.id,
                    status: 'PENDING'
                }))
            })
        }

        return NextResponse.json({ run, count: cases.length })
    } catch (e) {
        return NextResponse.json({ error: 'Failed to create run' }, { status: 500 })
    }
}
