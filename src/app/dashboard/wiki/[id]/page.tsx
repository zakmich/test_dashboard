'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'

export default function WikiDetailPage() {
    const params = useParams()
    const router = useRouter()
    const [page, setPage] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(false)
    const [content, setContent] = useState('')
    const [title, setTitle] = useState('')

    useEffect(() => {
        fetch(`/api/wiki/${params.id}`)
            .then(res => res.json())
            .then(data => {
                setPage(data.page)
                setTitle(data.page.title)
                setContent(data.page.content)
                setLoading(false)
            })
    }, [params.id])

    const handleSave = async () => {
        await fetch(`/api/wiki/${params.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, content })
        })
        setPage({ ...page, title, content })
        setEditing(false)
    }

    if (loading) return <p>Loading...</p>

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                {editing ? (
                    <input className="input" value={title} onChange={e => setTitle(e.target.value)} style={{ fontSize: '1.5rem', fontWeight: 'bold' }} />
                ) : (
                    <h1>{page.title}</h1>
                )}

                <div>
                    {editing ? (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={() => setEditing(false)} className="btn btn-secondary">Cancel</button>
                            <button onClick={handleSave} className="btn btn-primary">Save Changes</button>
                        </div>
                    ) : (
                        <button onClick={() => setEditing(true)} className="btn btn-primary">Edit Page</button>
                    )}
                </div>
            </div>

            {editing ? (
                <textarea
                    className="input"
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    style={{ width: '100%', minHeight: '500px', fontFamily: 'monospace', lineHeight: '1.5' }}
                />
            ) : (
                <div className="card" style={{ minHeight: '300px', whiteSpace: 'pre-wrap', fontFamily: 'sans-serif' }}>
                    {page.content}
                </div>
            )}
        </div>
    )
}
