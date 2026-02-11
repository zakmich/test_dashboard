'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'

export default function TestCasesPage() {
    const { hasRole } = useAuth()
    const [cases, setCases] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)

    const [formData, setFormData] = useState({
        title: '',
        steps: '',
        expectedResult: '',
        priority: 'MEDIUM'
    })

    const fetchCases = async () => {
        try {
            const res = await fetch('/api/cases')
            const data = await res.json()
            if (res.ok) setCases(data.cases)
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCases()
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch('/api/cases', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (res.ok) {
                setShowModal(false)
                setFormData({ title: '', steps: '', expectedResult: '', priority: 'MEDIUM' })
                fetchCases()
            }
        } catch (e) {
            console.error(e)
        }
    }

    const canCreate = hasRole(['ADMIN', 'QA_LEAD', 'TESTER'])

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Test Cases</h1>
                {canCreate && (
                    <button onClick={() => setShowModal(true)} className="btn btn-primary">
                        + New Case
                    </button>
                )}
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {cases.map((c) => (
                        <div key={c.id} className="card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <h3 style={{ margin: 0 }}>{c.title}</h3>
                                <span style={{
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    backgroundColor: c.priority === 'HIGH' ? 'var(--error-color)' :
                                        c.priority === 'MEDIUM' ? 'var(--warning-color)' : 'var(--success-color)',
                                    color: '#000'
                                }}>
                                    {c.priority}
                                </span>
                            </div>
                            <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{c.steps.substring(0, 100)}...</p>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                Created by {c.createdBy?.name} on {new Date(c.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                }}>
                    <div className="card" style={{ width: '500px', maxWidth: '90%' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>New Test Case</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label" style={{ display: 'block', marginBottom: '0.25rem' }}>Title</label>
                                <input
                                    className="input"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label" style={{ display: 'block', marginBottom: '0.25rem' }}>Steps (Markdown/Text)</label>
                                <textarea
                                    className="input"
                                    style={{ minHeight: '100px', fontFamily: 'monospace' }}
                                    value={formData.steps}
                                    onChange={e => setFormData({ ...formData, steps: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label" style={{ display: 'block', marginBottom: '0.25rem' }}>Expected Result</label>
                                <input
                                    className="input"
                                    value={formData.expectedResult}
                                    onChange={e => setFormData({ ...formData, expectedResult: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label className="label" style={{ display: 'block', marginBottom: '0.25rem' }}>Priority</label>
                                <select
                                    className="input"
                                    value={formData.priority}
                                    onChange={e => setFormData({ ...formData, priority: e.target.value })}
                                >
                                    <option value="LOW">Low</option>
                                    <option value="MEDIUM">Medium</option>
                                    <option value="HIGH">High</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                                <button type="submit" className="btn btn-primary">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
