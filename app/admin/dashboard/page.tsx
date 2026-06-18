import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import AdminLayout from '@/components/AdminLayout'

export const dynamic = 'force-dynamic'

async function getStats() {
  const [reelsRes, teamRes] = await Promise.all([
    supabaseAdmin.from('reels').select('id', { count: 'exact', head: true }),
    supabaseAdmin.from('team_members').select('id', { count: 'exact', head: true }),
  ])
  return {
    reels: reelsRes.count ?? 0,
    team: teamRes.count ?? 0,
  }
}

export default async function DashboardPage() {
  const cookieStore = cookies()
  if (cookieStore.get('admin_session')?.value !== 'authenticated') {
    redirect('/admin')
  }

  const stats = await getStats()

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <div className="mb-8">
          <h1 className="font-syne font-bold text-white text-2xl">Dashboard</h1>
          <p className="text-text-muted font-inter text-sm mt-1">Welcome back, DG Aryan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {[
            { label: 'Portfolio Reels', value: stats.reels, icon: '🎬' },
            { label: 'Team Members', value: stats.team, icon: '👥' },
            { label: 'Active Plans', value: 3, icon: '📦' },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6 border border-gold/10">
              <div className="text-2xl mb-3">{s.icon}</div>
              <p className="font-syne font-bold text-3xl text-gold mb-1">{s.value}</p>
              <p className="text-text-muted text-sm font-inter">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-7">
          <h2 className="font-syne font-semibold text-white mb-5">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { href: '/admin/dashboard/portfolio', label: 'Add Portfolio Reel', icon: '➕' },
              { href: '/admin/dashboard/team', label: 'Manage Team', icon: '👤' },
              { href: '/admin/dashboard/settings', label: 'Update Settings', icon: '⚙️' },
              { href: '/', label: 'View Live Site ↗', icon: '🌐' },
            ].map((a) => (
              <a
                key={a.href}
                href={a.href}
                target={a.label.includes('↗') ? '_blank' : undefined}
                rel={a.label.includes('↗') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 p-4 rounded-xl border border-gold/10 hover:border-gold/30 hover:bg-gold/5 transition-all text-sm font-inter text-text-muted hover:text-white"
              >
                <span>{a.icon}</span> {a.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
