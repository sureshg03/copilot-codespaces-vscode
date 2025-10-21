import { Link, NavLink } from 'react-router-dom'
import { Bell, Command, HomeIcon, LayoutDashboard, Users2 } from 'lucide-react'
import { CommandPalette } from '../CommandPalette'
import { ThemeToggle } from '../theme/ThemeToggle'
import { ReactNode } from 'react'
import { Toaster } from '../notifications/Toaster'

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="bg-secondary/50 border-r p-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-2xl bg-primary/10 grid place-items-center">
            <span className="text-primary font-bold">CP</span>
          </div>
          <span className="font-semibold">Client Portal</span>
        </div>
        <nav className="space-y-1">
          <NavLink to="/" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white ${isActive ? 'bg-white text-primary' : ''}`}>
            <HomeIcon size={18}/> Home
          </NavLink>
          <NavLink to="/client" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white ${isActive ? 'bg-white text-primary' : ''}`}>
            <Users2 size={18}/> Client
          </NavLink>
          <NavLink to="/freelancer" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white ${isActive ? 'bg-white text-primary' : ''}`}>
            <LayoutDashboard size={18}/> Freelancer
          </NavLink>
          <NavLink to="/admin" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white ${isActive ? 'bg-white text-primary' : ''}`}>
            <LayoutDashboard size={18}/> Admin
          </NavLink>
        </nav>
      </aside>
      <div className="grid grid-rows-[56px_1fr]">
        <header className="flex items-center justify-between px-4 border-b bg-white">
          <Link to="/" className="lg:hidden font-semibold">Client Portal</Link>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-xl border text-sm flex items-center gap-1">
              <Command size={16}/> <span>Cmd + K</span>
            </button>
            <button className="h-9 w-9 rounded-full bg-secondary grid place-items-center">
              <Bell size={18}/>
            </button>
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-primary/15 grid place-items-center text-primary font-semibold">KW</div>
          </div>
        </header>
        <main>
          <CommandPalette />
          <Toaster />
          {children}
        </main>
      </div>
    </div>
  )
}
