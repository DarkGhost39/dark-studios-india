'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'

type Reel = { id: string; url: string; title: string | null; created_at: string }

export default function AdminPortfolioPage() {
  const [reels, setReels] = useState<Reel[]>([])
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const fetchReels = async () => {
    const res = await fetch('/api/reels')
    if (res.status === 401) { router.push('/admin'); return }
    const data = await res.json()
    setReels(Array.isArray(data) ? data : [])
  }

  useEffect(() => { fetchReels() }, [])

  const handleAdd = async () => {
    if (!url.trim()) { setError('URL is required'); return }
    setLoading(true); setError(''); setSuccess('')
    const res = await fetch('/api/reels', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: url.trim(), title: title.trim() || null }),
    })
    if (res.ok) {
      setUrl(''); setTitle('')
      setSuccess('Reel added successfully!')
      fetchReels()
    } else {
      const d = await res.json()
      setError(d.error || 'Failed to add reel')
    }
    setLoading(false)
    setTimeout(() => setSuccess(''), 3000)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this reel?')) return
    setDeleting(id)
    const res = await fetch('/api/reels', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    if (res.ok) fetchReels()
    setDeleting(null)
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl">
        <div className="mb-8">
          <h1 className="font-syne font-bold text-white text-2xl">Portfolio Management</h1>
          <p className="text-text-muted font-inter text-sm mt-1">Add and manage Instagram Reels.</p>
        </div>

        {/* Add form */}
        <div className="glass rounded-2xl p-7 mb-8">
          <h2 className="font-syne font-semibold text-white mb-5">Add New Reel</h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-text-dim text-xs font-inter mb-1.5 block">Instagram Reel URL *</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.instagram.com/reel/ABC123/"
                className="w-full bg-surface border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
              />
            </div>
            <div>
              <label className="text-text-dim text-xs font-inter mb-1.5 block">Title (optional)</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Brand Video for Gajraj Computers"
                className="w-full bg-surface border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
              />
            </div>

            {error && <p className="text-red-400 text-xs font-inter">{error}</p>}
            {success && <p className="text-green-400 text-xs font-inter">{success}</p>}

            <button
              onClick={handleAdd}
              disabled={loading}
              className="self-start px-6 py-2.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all disabled:opacity-50"
            >
              {loading ? 'Adding...' : '+ Add Reel'}
            </button>
          </div>
        </div>

        {/* Reels list */}
        <div className="glass rounded-2xl p-7">
          <h2 className="font-syne font-semibold text-white mb-5">All Reels ({reels.length})</h2>
          {reels.length === 0 ? (
            <p className="text-text-dim text-sm font-inter">No reels added yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {reels.map((reel) => (
                <div key={reel.id} className="flex items-center gap-3 p-4 rounded-xl bg-surface/60 border border-gold/8">
                  <div className="flex-1 min-w-0">
                    {reel.title && <p className="text-white text-sm font-inter font-medium truncate mb-0.5">{reel.title}</p>}
                    <a href={reel.url} target="_blank" rel="noopener noreferrer" className="text-gold text-xs font-inter truncate block hover:underline">
                      {reel.url}
                    </a>
                    <p className="text-text-dim text-xs font-inter mt-0.5">
                      {new Date(reel.created_at).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(reel.id)}
                    disabled={deleting === reel.id}
                    className="flex-shrink-0 px-3 py-1.5 rounded-lg border border-red-500/25 text-red-400 text-xs font-inter hover:bg-red-500/10 transition-colors disabled:opacity-50"
                  >
                    {deleting === reel.id ? '...' : 'Delete'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
