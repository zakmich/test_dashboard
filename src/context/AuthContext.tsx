'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface User {
    id: string
    email: string
    role: string
    name: string | null
}

interface AuthContextType {
    user: User | null
    loading: boolean
    hasRole: (role: string | string[]) => boolean
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    hasRole: () => false,
    logout: async () => { },
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        async function checkAuth() {
            try {
                const res = await fetch('/api/auth/me')
                if (res.ok) {
                    const data = await res.json()
                    setUser(data.user)
                }
            } catch (e) {
                console.error(e)
            } finally {
                setLoading(false)
            }
        }
        checkAuth()
    }, [])

    const logout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' })
        setUser(null)
        router.push('/login')
    }

    const hasRole = (role: string | string[]) => {
        if (!user) return false
        if (user.role === 'ADMIN') return true

        if (Array.isArray(role)) {
            return role.includes(user.role)
        }
        return user.role === role
    }

    return (
        <AuthContext.Provider value={{ user, loading, hasRole, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
