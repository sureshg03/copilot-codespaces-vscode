import { useEffect, useState } from 'react'
import { Command } from 'cmdk'
import { useNavigate } from 'react-router-dom'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === 'k'
      const mod = e.ctrlKey || e.metaKey
      if (mod && isK) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (path: string) => {
    navigate(path)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 grid place-items-start pt-24 z-50">
      <Command className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border bg-white">
        <Command.Input placeholder="Type a command or search..." className="w-full px-4 py-3 outline-none" />
        <Command.List className="max-h-80 overflow-y-auto">
          <Command.Empty className="px-4 py-6 text-sm opacity-60">No results found.</Command.Empty>
          <Command.Group heading="Navigate" className="px-2 py-2">
            <Command.Item onSelect={() => go('/')}>Home</Command.Item>
            <Command.Item onSelect={() => go('/client')}>Client Dashboard</Command.Item>
            <Command.Item onSelect={() => go('/freelancer')}>Freelancer Dashboard</Command.Item>
            <Command.Item onSelect={() => go('/admin')}>Admin Dashboard</Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  )
}
