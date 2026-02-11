'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'

export default function RunDetailPage() {
    const params = useParams()
    const [run, setRun] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    const fetchRun = async () => {
        const res = await fetch(`/api/runs/${params.id}`)
        const data = await res.json()
        setRun(data.run)
        setLoading(false)
    }

    useEffect(() => {
        fetchRun()
    }, [params.id])

    const updateStatus = async (executionId: string, status: string) => {
        // Optimistic update
        setRun((prev: any) => ({
            ...prev,
            executions: prev.executions.map((ex: any) =>
                ex.id === executionId ? { ...ex, status } : ex
            )
        }))

        await fetch(`/api/executions/${executionId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        })
    }

    if (loading) return <p>Loading...</p>
    if (!run) return <p>Run not found</p>

    const stats = {
        total: run.executions.length,
        pass: run.executions.filter((e: any) => e.status === 'PASS').length,
        fail: run.executions.filter((e: any) => e.status === 'FAIL').length,
        pending: run.executions.filter((e: any) => e.status === 'PENDING').length,
    }

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ marginBottom: '0.5rem' }}>{run.title}</h1>
                <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span>Total: {stats.total}</span>
                    <span style={{ color: 'var(--success-color)' }}>Pass: {stats.pass}</span>
                    <span style={{ color: 'var(--error-color)' }}>Fail: {stats.fail}</span>
                    <span>Pending: {stats.pending}</span>
                </div>
                <div style={{ marginTop: '1rem', height: '6px', backgroundColor: 'var(--background-tertiary)', borderRadius: '3px', overflow: 'hidden', display: 'flex' }}>
                    <div style={{ width: `${(stats.pass / stats.total) * 100}%`, backgroundColor: 'var(--success-color)' }} />
                    <div style={{ width: `${(stats.fail / stats.total) * 100}%`, backgroundColor: 'var(--error-color)' }} />
                </div>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {run.executions.map((ex: any) => (
                    <div key={ex.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <span style={{
                                        fontSize: '0.7rem', fontWeight: 600, padding: '0.1rem 0.4rem', borderRadius: '4px',
                                        backgroundColor: ex.testCase.priority === 'HIGH' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                                        color: ex.testCase.priority === 'HIGH' ? 'var(--error-color)' : 'var(--text-secondary)'
                                    }}>{ex.testCase.priority}</span>
                                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{ex.testCase.title}</h3>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
                                    {ex.testCase.steps}
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => updateStatus(ex.id, 'PASS')}
                                    className="btn"
                                    style={{
                                        backgroundColor: ex.status === 'PASS' ? 'var(--success-color)' : 'var(--background-tertiary)',
                                        color: ex.status === 'PASS' ? '#000' : 'var(--text-primary)',
                                        flex: 1
                                    }}
                                >
                                    Pass
                                </button>
                                <button
                                    onClick={() => updateStatus(ex.id, 'FAIL')}
                                    className="btn"
                                    style={{
                                        backgroundColor: ex.status === 'FAIL' ? 'var(--error-color)' : 'var(--background-tertiary)',
                                        color: ex.status === 'FAIL' ? '#fff' : 'var(--text-primary)',
                                        flex: 1
                                    }}
                                >
                                    Fail
                                </button>
                                <button
                                    onClick={() => updateStatus(ex.id, 'BLOCKED')}
                                    className="btn"
                                    style={{
                                        backgroundColor: ex.status === 'BLOCKED' ? 'var(--warning-color)' : 'var(--background-tertiary)',
                                        color: ex.status === 'BLOCKED' ? '#000' : 'var(--text-primary)',
                                        flex: 1
                                    }}
                                >
                                    Block
                                </button>
                            </div>
                        </div>

                        {/* Status indicator if needed, but buttons show it */}
                    </div>
                ))}
            </div>
        </div>
    )
}
