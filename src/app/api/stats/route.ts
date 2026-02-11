import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    const [totalCases, totalRuns, wikiPages, openBugs] = await Promise.all([
        prisma.testCase.count(),
        prisma.testRun.count(),
        prisma.wikiPage.count(),
        prisma.bugReport.count({ where: { status: 'OPEN' } })
    ])

    // Aggregate Run Stats
    const executions = await prisma.testExecution.findMany({
        select: { status: true }
    })

    const totalExecutions = executions.length
    const pass = executions.filter(e => e.status === 'PASS').length
    const fail = executions.filter(e => e.status === 'FAIL').length

    return NextResponse.json({
        stats: {
            totalCases,
            totalRuns,
            wikiPages,
            openBugs,
            passRate: totalExecutions ? Math.round((pass / totalExecutions) * 100) : 0,
            failRate: totalExecutions ? Math.round((fail / totalExecutions) * 100) : 0
        }
    })
}
