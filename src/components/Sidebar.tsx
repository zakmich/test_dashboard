'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

const navItems = [
    { href: '/dashboard', label: 'Overview' },
    { href: '/dashboard/cases', label: 'Test Cases' },
    { href: '/dashboard/runs', label: 'Test Runs' },
    { href: '/dashboard/wiki', label: 'Wiki' },
    { href: '/dashboard/ai', label: 'AI Command Center' },
]

export function Sidebar() {
    const pathname = usePathname()
    const { user, logout } = useAuth()

    return (
        <aside style={{
            width: '250px',
            backgroundColor: 'var(--background-secondary)',
            borderRight: '1px solid var(--border-color)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <h2 style={{ marginBottom: '2rem', color: 'var(--accent-color)' }}>QA Hub</h2>

            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none' }}>
                    {navItems.map((item) => (
                        <li key={item.href} style={{ marginBottom: '0.5rem' }}>
                            <Link href={item.href}
                                style={{
                                    display: 'block',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '6px',
                                    backgroundColor: pathname === item.href ? 'var(--background-tertiary)' : 'transparent',
                                    color: pathname === item.href ? 'var(--accent-color)' : 'var(--text-secondary)',
                                    fontWeight: pathname === item.href ? 600 : 400
                                }}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600 }}>{user?.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user?.role}</div>
                </div>
                <button onClick={logout} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                    Sign Out
                </button>
            </div>
        </aside>
    )
}
