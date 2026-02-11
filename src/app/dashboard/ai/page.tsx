'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AICommandCenter() {
    const [analyzing, setAnalyzing] = useState(false)
    const [result, setResult] = useState<any>(null)
    const [file, setFile] = useState<File | null>(null)
    const [fileUrl, setFileUrl] = useState<string>('')
    const router = useRouter()

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const f = e.target.files[0]
            setFile(f)
            setFileUrl(URL.createObjectURL(f))
            setResult(null)
        }
    }

    const analyzeMedia = async () => {
        if (!file) return
        setAnalyzing(true)

        // Simulate AI Latency
        setTimeout(() => {
            setAnalyzing(false)

            // Mock Response Logic
            if (file.type.startsWith('video') || file.name.includes('walkthrough')) {
                setResult({
                    type: 'TEST_CASE',
                    data: {
                        title: `Generated Test: ${file.name} Flow`,
                        steps: '1. User lands on page\n2. Clicks button\n3. Verifies modal opens',
                        expectedResult: 'Modal should be visible',
                        priority: 'MEDIUM'
                    }
                })
            } else {
                setResult({
                    type: 'BUG',
                    data: {
                        title: `UI Issue detected in ${file.name}`,
                        description: 'The primary button alignment seems off by 10px compared to the design spec inferred from context.',
                        severity: 'LOW',
                        sourceMediaUrl: 'uploaded-image.png' // Mock URL
                    }
                })
            }
        }, 2500)
    }

    const saveBug = async () => {
        if (!result || result.type !== 'BUG') return
        await fetch('/api/bugs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(result.data)
        })
        alert('Bug Report Created!')
        setResult(null)
        setFile(null)
    }

    const saveTestCase = async () => {
        if (!result || result.type !== 'TEST_CASE') return
        await fetch('/api/cases', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(result.data)
        })
        alert('Test Case Created!')
        setResult(null)
        setFile(null)
    }

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>AI Command Center</h1>

            <div className="card" style={{ marginBottom: '2rem', textAlign: 'center', padding: '3rem' }}>
                <input
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    id="file-upload"
                    accept="image/*,video/*"
                />
                <label htmlFor="file-upload" className="btn btn-secondary" style={{ display: 'inline-block', cursor: 'pointer', fontSize: '1.2rem', padding: '1rem 2rem' }}>
                    {file ? file.name : 'Upload Screenshot or Recording'}
                </label>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                    Drag and drop or click to upload. Supports .png, .jpg, .mp4
                </p>
            </div>

            {file && !analyzing && !result && (
                <div style={{ textAlign: 'center' }}>
                    <button onClick={analyzeMedia} className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '0.8rem 2rem' }}>
                        Analyze with Multimodal AI
                    </button>
                </div>
            )}

            {analyzing && (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Analyzing Media...</div>
                    <div style={{ color: 'var(--accent-color)' }}>identifying UI components, anomalies, and user flows</div>
                </div>
            )}

            {result && (
                <div className="card" style={{ border: '2px solid var(--accent-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h2>AI Analysis Result: {result.type === 'BUG' ? 'Potential Bug Detected' : 'Test Flow Identified'}</h2>
                        <span style={{ color: 'var(--accent-color)' }}>Confidence: 94%</span>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label>Title</label>
                            <input className="input" value={result.data.title} onChange={e => setResult({ ...result, data: { ...result.data, title: e.target.value } })} />
                        </div>

                        {result.type === 'BUG' ? (
                            <>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Description</label>
                                    <textarea className="input" value={result.data.description} onChange={e => setResult({ ...result, data: { ...result.data, description: e.target.value } })} />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Severity</label>
                                    <select className="input" value={result.data.severity} onChange={e => setResult({ ...result, data: { ...result.data, severity: e.target.value } })}>
                                        <option value="LOW">Low</option>
                                        <option value="MEDIUM">Medium</option>
                                        <option value="HIGH">High</option>
                                    </select>
                                </div>
                            </>
                        ) : (
                            <>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Steps</label>
                                    <textarea className="input" style={{ minHeight: '100px' }} value={result.data.steps} onChange={e => setResult({ ...result, data: { ...result.data, steps: e.target.value } })} />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Expected Result</label>
                                    <input className="input" value={result.data.expectedResult} onChange={e => setResult({ ...result, data: { ...result.data, expectedResult: e.target.value } })} />
                                </div>
                            </>
                        )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button onClick={() => setResult(null)} className="btn btn-secondary">Discard</button>
                        <button onClick={result.type === 'BUG' ? saveBug : saveTestCase} className="btn btn-primary">
                            {result.type === 'BUG' ? 'Create Bug Report' : 'Create Test Case'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
