'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function RunsPage() {
    const [runs, setRuns] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        fetch('/api/runs')
            .then(res => res.json())
            .then(data => {
                setRuns(data.runs)
                setLoading(false)
            })
    }, [])

    const createRun = async (type: 'SMOKE' | 'ALL') => {
        const title = type === 'SMOKE'
            ? `Smoke Test - ${new Date().toLocaleString()}`
            : `Regression Run - ${new Date().toLocaleString()}`

        const res = await fetch('/api/runs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, includeTags: type })
        })

        if (res.ok) {
            const data = await res.json()
            router.push(`/dashboard/runs/${data.run.id}`)
        }
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Test Runs</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => createRun('SMOKE')} className="btn btn-primary" style={{ backgroundColor: '#eab308' }}>
                        Start Smoke Test
                    </button>
                    <button onClick={() => createRun('ALL')} className="btn btn-primary">
                        Start New Run
                    </button>
                </div>
            </div>

            {loading ? <p>Loading...</p> : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {runs.map(run => (
                        <div key={run.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ marginBottom: '0.25rem' }}>
                                    <Link href={`/dashboard/runs/${run.id}`} style={{ color: 'var(--text-primary)', textDecoration: 'underline' }}>
                                        {run.title}
                                    </Link>
                                </h3>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {new Date(run.createdAt).toLocaleString()} • {run._count?.executions || 0} Cases
                                </div>
                            </div>
                            <div>
                                <span style={{
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '99px',
                                    backgroundColor: run.status === 'ACTIVE' ? 'var(--accent-color)' : 'var(--background-tertiary)',
                                    fontSize: '0.8rem'
                                }}>
                                    {run.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
