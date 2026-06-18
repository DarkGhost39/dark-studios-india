'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'

type Config = { email: string; whatsapp: string; instagram: string; facebook: string }

export default function AdminSettingsPage() {
  const [config, setConfig] = useState<Config>({ email: '', whatsapp: '', instagram: '', facebook: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch('/api/config')
      .then((r) => { if (r.status === 401) { router.push('/admin'); return null } return r.json() })
      .then((d) => { if (d) setConfig({ email: d.email || '', whatsapp: d.whatsapp || '', instagram: d.instagram || '', facebook: d.facebook || '' }) })
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({ ...config, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    setSaving(true); setError(''); setSuccess('')
    const res = await fetch('/api/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    })
    if (res.ok) {
      setSuccess('Settings saved successfully!')
    } else {
      const d = await res.json()
      setError(d.error || 'Failed to save settings')
    }
    setSaving(false)
    setTimeout(() => setSuccess(''), 3000)
  }

  const fields = [
    { name: 'email', label: 'Email Address', placeholder: 'darkstudios.india@gmail.com', type: 'email' },
    { name: 'whatsapp', label: 'WhatsApp Number', placeholder: '+917742715314', type: 'text' },
    { name: 'instagram', label: 'Instagram Page URL', placeholder: 'https://instagram.com/darkstudiosindia', type: 'url' },
    { name: 'facebook', label: 'Facebook Page URL', placeholder: 'https://facebook.com/darkstudiosindia', type: 'url' },
  ]

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="mb-8">
          <h1 className="font-syne font-bold text-white text-2xl">Site Settings</h1>
          <p className="text-text-muted font-inter text-sm mt-1">Update your contact and social media details.</p>
        </div>

        <div className="glass rounded-2xl p-7">
          <div className="flex flex-col gap-5">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="text-text-dim text-xs font-inter mb-1.5 block uppercase tracking-widest">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={config[field.name as keyof Config]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full bg-surface border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
                />
              </div>
            ))}

            {error && <p className="text-red-400 text-xs font-inter">{error}</p>}
            {success && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/25">
                <span className="text-green-400 text-xs font-inter">{success}</span>
              </div>
            )}

            <button
              onClick={handleSave}
              disabled={saving}
              className="self-start px-8 py-3 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="mt-8 glass rounded-2xl p-7 border border-red-500/15">
          <h2 className="font-syne font-semibold text-red-400 mb-3">Admin Access</h2>
          <p className="text-text-muted text-xs font-inter mb-4">
            Your admin password is set via the <code className="text-gold bg-surface px-1.5 py-0.5 rounded text-xs">ADMIN_PASSWORD</code> environment variable in Vercel. To change it, update the env var and redeploy.
          </p>
          <a
            href="https://vercel.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-inter text-text-dim hover:text-gold transition-colors"
          >
            Open Vercel Dashboard ↗
          </a>
        </div>
      </div>
    </AdminLayout>
  )
}
