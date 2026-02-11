'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function WikiPage() {
    const [pages, setPages] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [title, setTitle] = useState('')

    useEffect(() => {
        fetch('/api/wiki')
            .then(res => res.json())
            .then(data => {
                setPages(data.pages)
                setLoading(false)
            })
    }, [])

    const createPage = async (e: React.FormEvent) => {
        e.preventDefault()
        const res = await fetch('/api/wiki', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, content: '# ' + title })
        })
        if (res.ok) {
            window.location.reload()
        }
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Documentation Wiki</h1>
                <button onClick={() => setShowModal(true)} className="btn btn-primary">
                    + New Page
                </button>
            </div>

            {loading ? <p>Loading...</p> : (
                <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
                    {pages.map(page => (
                        <Link key={page.id} href={`/dashboard/wiki/${page.id}`}>
                            <div className="card" style={{ height: '100%', cursor: 'pointer', transition: 'transform 0.2s' }}>
                                <h3 style={{ marginBottom: '0.5rem' }}>{page.title}</h3>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    Last updated: {new Date(page.lastUpdated).toLocaleDateString()}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h2 style={{ marginBottom: '1rem' }}>Create Page</h2>
                        <form onSubmit={createPage}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Title</label>
                                <input className="input" value={title} onChange={e => setTitle(e.target.value)} required />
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
