import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import fs from 'fs'
import path from 'path'

export const dynamic = 'force-dynamic'

export async function GET() {
    const debugInfo: any = {
        cwd: process.cwd(),
        filesInCwd: fs.readdirSync(process.cwd()),
        prismaEnv: process.env.DATABASE_URL,
    }

    try {
        // Check if prisma directory exists
        const prismaPath = path.join(process.cwd(), 'prisma')
        if (fs.existsSync(prismaPath)) {
            debugInfo.filesInPrisma = fs.readdirSync(prismaPath)
        } else {
            debugInfo.prismaDirExists = false
        }

        const users = await prisma.user.findMany()
        return NextResponse.json({ ...debugInfo, status: 'ok', userCount: users.length })
    } catch (error: any) {
        return NextResponse.json({
            ...debugInfo,
            status: 'error',
            message: error.message,
            stack: error.stack,
        }, { status: 500 })
    }
}
