import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
    try {
        const { title, description, severity, sourceMediaUrl } = await request.json()

        const bug = await prisma.bugReport.create({
            data: {
                title,
                description,
                severity,
                status: 'OPEN',
                sourceMediaUrl
            }
        })

        return NextResponse.json({ bug })
    } catch (e) {
        return NextResponse.json({ error: 'Failed to create bug' }, { status: 500 })
    }
}
