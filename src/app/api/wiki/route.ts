import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    const pages = await prisma.wikiPage.findMany({
        orderBy: { lastUpdated: 'desc' }
    })
    return NextResponse.json({ pages })
}

export async function POST(request: Request) {
    try {
        const { title, content } = await request.json()
        const page = await prisma.wikiPage.create({
            data: { title, content }
        })
        return NextResponse.json({ page })
    } catch (e) {
        return NextResponse.json({ error: 'Create failed' }, { status: 500 })
    }
}
