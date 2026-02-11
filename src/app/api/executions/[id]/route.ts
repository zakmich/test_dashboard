import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    try {
        const { status, notes } = await request.json()
        const id = params.id

        const execution = await prisma.testExecution.update({
            where: { id },
            data: { status, notes }
        })

        // Record history
        await prisma.executionHistory.create({
            data: {
                executionId: id,
                status
            }
        })

        return NextResponse.json({ execution })
    } catch (e) {
        return NextResponse.json({ error: 'Update failed' }, { status: 500 })
    }
}
