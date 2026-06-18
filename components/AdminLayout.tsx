'use client'
import { ReactNode, useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '◉' },
  { href: '/admin/dashboard/portfolio', label: 'Portfolio', icon: '🎬' },
  { href: '/admin/dashboard/team', label: 'Team', icon: '👥' },
  { href: '/admin/dashboard/settings', label: 'Settings', icon: '⚙️' },
]

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin')
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="w-60 bg-surface border-r border-gold/10 flex flex-col fixed h-full z-40 hidden md:flex">
        <div className="p-6 border-b border-gold/10">
          <p className="font-syne font-bold text-white text-sm">Dark Studios India</p>
          <p className="text-text-dim text-xs font-inter mt-0.5">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-inter transition-all ${
                pathname === item.href
                  ? 'bg-gold/10 text-gold border border-gold/20'
                  : 'text-text-muted hover:text-white hover:bg-surface'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gold/10">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-inter text-text-muted hover:text-red-400 transition-colors"
          >
            <span>🚪</span> {loggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-60 p-6 sm:p-8">
        {children}
      </div>
    </div>
  )
}
