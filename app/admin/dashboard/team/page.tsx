'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'

type Member = { id: string; name: string; role: string; photo_url: string | null; display_order: number }

export default function AdminTeamPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [form, setForm] = useState({ name: '', role: '', photo_url: '', display_order: '0' })
  const [editId, setEditId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const fetchMembers = async () => {
    const res = await fetch('/api/team')
    if (res.status === 401) { router.push('/admin'); return }
    const data = await res.json()
    setMembers(Array.isArray(data) ? data : [])
  }

  useEffect(() => { fetchMembers() }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.role.trim()) { setError('Name and role are required'); return }
    setLoading(true); setError(''); setSuccess('')

    const payload = {
      ...(editId ? { id: editId } : {}),
      name: form.name.trim(),
      role: form.role.trim(),
      photo_url: form.photo_url.trim() || null,
      display_order: parseInt(form.display_order) || 0,
    }

    const res = await fetch('/api/team', {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      setForm({ name: '', role: '', photo_url: '', display_order: '0' })
      setEditId(null)
      setSuccess(editId ? 'Member updated!' : 'Member added!')
      fetchMembers()
    } else {
      const d = await res.json()
      setError(d.error || 'Failed to save member')
    }
    setLoading(false)
    setTimeout(() => setSuccess(''), 3000)
  }

  const handleEdit = (m: Member) => {
    setEditId(m.id)
    setForm({ name: m.name, role: m.role, photo_url: m.photo_url || '', display_order: String(m.display_order) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this team member?')) return
    setDeleting(id)
    await fetch('/api/team', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    fetchMembers()
    setDeleting(null)
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl">
        <div className="mb-8">
          <h1 className="font-syne font-bold text-white text-2xl">Team Management</h1>
          <p className="text-text-muted font-inter text-sm mt-1">Add or edit team member profiles.</p>
        </div>

        {/* Form */}
        <div className="glass rounded-2xl p-7 mb-8">
          <h2 className="font-syne font-semibold text-white mb-5">{editId ? 'Edit Member' : 'Add New Member'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'name', label: 'Full Name *', placeholder: 'Rahul Kumar' },
              { name: 'role', label: 'Role *', placeholder: 'Video Editor' },
              { name: 'photo_url', label: 'Photo URL', placeholder: 'https://i.imgur.com/...' },
              { name: 'display_order', label: 'Display Order', placeholder: '1' },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-text-dim text-xs font-inter mb-1.5 block">{field.label}</label>
                <input
                  type={field.name === 'display_order' ? 'number' : 'text'}
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full bg-surface border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
                />
              </div>
            ))}
          </div>

          {error && <p className="text-red-400 text-xs font-inter mt-3">{error}</p>}
          {success && <p className="text-green-400 text-xs font-inter mt-3">{success}</p>}

          <div className="flex gap-3 mt-5">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-2.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all disabled:opacity-50"
            >
              {loading ? 'Saving...' : editId ? 'Update Member' : '+ Add Member'}
            </button>
            {editId && (
              <button
                onClick={() => { setEditId(null); setForm({ name: '', role: '', photo_url: '', display_order: '0' }); setError('') }}
                className="px-5 py-2.5 border border-gold/20 text-text-muted text-sm font-inter rounded-full hover:text-white transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Members list */}
        <div className="glass rounded-2xl p-7">
          <h2 className="font-syne font-semibold text-white mb-5">Team Members ({members.length})</h2>
          {members.length === 0 ? (
            <p className="text-text-dim text-sm font-inter">No team members added yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {members.map((m) => (
                <div key={m.id} className="flex items-center gap-3 p-4 rounded-xl bg-surface/60 border border-gold/8">
                  <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold font-syne font-bold text-sm">{m.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-inter font-medium">{m.name}</p>
                    <p className="text-text-dim text-xs font-inter">{m.role}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(m)} className="px-3 py-1.5 rounded-lg border border-gold/20 text-gold text-xs font-inter hover:bg-gold/10 transition-colors">Edit</button>
                    <button onClick={() => handleDelete(m.id)} disabled={deleting === m.id} className="px-3 py-1.5 rounded-lg border border-red-500/25 text-red-400 text-xs font-inter hover:bg-red-500/10 transition-colors disabled:opacity-50">
                      {deleting === m.id ? '...' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
