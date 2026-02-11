import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    const page = await prisma.wikiPage.findUnique({
        where: { id: params.id }
    })
    return NextResponse.json({ page })
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    try {
        const { title, content } = await request.json()
        const page = await prisma.wikiPage.update({
            where: { id: params.id },
            data: { title, content }
        })
        return NextResponse.json({ page })
    } catch (e) {
        return NextResponse.json({ error: 'Update failed' }, { status: 500 })
    }
}
