'use client'

import { useState, useEffect } from 'react'

export default function DashboardPage() {
    const [stats, setStats] = useState<any>(null)

    useEffect(() => {
        fetch('/api/stats')
            .then(res => res.json())
            .then(data => setStats(data.stats))
    }, [])

    if (!stats) return <p>Loading Dashboard...</p>

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Quality Assurance Overview</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.passRate}%</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Overall Pass Rate</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--error-color)' }}>{stats.openBugs}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Open Bugs</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{stats.totalRuns}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Total Runs</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{stats.totalCases}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Test Cases</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Smoke Test Health</h2>
                    <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--background-tertiary)', borderRadius: '8px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Visualize Smoke Trends Here</span>
                        {/* Chart placeholder */}
                    </div>
                </div>

                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Quick Actions</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button className="btn btn-primary" onClick={() => window.location.href = '/dashboard/runs'}>Start New Run</button>
                        <button className="btn btn-secondary" onClick={() => window.location.href = '/dashboard/cases'}>Create Test Case</button>
                        <button className="btn btn-secondary" onClick={() => window.location.href = '/dashboard/ai'}>Upload Evidence</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
