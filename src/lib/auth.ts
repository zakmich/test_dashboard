import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'default_secret_please_change')
const ALG = 'HS256'

export async function signSession(payload: any) {
    const jwt = await new SignJWT(payload)
        .setProtectedHeader({ alg: ALG })
        .setIssuedAt()
        .setExpirationTime('9h')
        .sign(secret)
    return jwt
}

export async function verifySession(token: string) {
    try {
        const { payload } = await jwtVerify(token, secret, {
            algorithms: [ALG],
        })
        return payload
    } catch (error) {
        return null
    }
}

export async function hashPassword(password: string) {
    return await bcrypt.hash(password, 10)
}

export async function comparePassword(password: string, hash: string) {
    return await bcrypt.compare(password, hash)
}

export const USER_ROLES = {
    ADMIN: 'ADMIN',
    QA_LEAD: 'QA_LEAD',
    TESTER: 'TESTER',
    VIEWER: 'VIEWER',
}
