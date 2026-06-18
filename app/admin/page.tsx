'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!password.trim()) return
    setLoading(true)
    setError('')

    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    if (res.ok) {
      router.push('/admin/dashboard')
    } else {
      setError('Incorrect password. Try again.')
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleLogin()
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="font-syne font-bold text-3xl text-white mb-2">Dark Studios India</h1>
          <p className="text-text-muted text-sm font-inter">Admin Panel</p>
          <div className="w-10 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        <div className="glass rounded-2xl p-8">
          <label className="text-text-dim text-xs font-inter mb-2 block uppercase tracking-widest">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter admin password"
            className="w-full bg-surface border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors mb-4"
          />

          {error && (
            <p className="text-red-400 text-xs font-inter mb-4">{error}</p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading || !password.trim()}
            className="w-full py-3 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Enter →'}
          </button>
        </div>

        <p className="text-center text-text-dim text-xs font-inter mt-6">
          © 2025 Dark Studios India
        </p>
      </div>
    </div>
  )
}
