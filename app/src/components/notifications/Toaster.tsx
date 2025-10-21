import { useEffect, useState } from 'react'

export function Toaster() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const id = setInterval(() => {
      setMessage('New project update available')
      setOpen(true)
      setTimeout(() => setOpen(false), 3000)
    }, 15000)
    return () => clearInterval(id)
  }, [])

  return open ? (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="rounded-2xl bg-white border shadow-sm px-4 py-3">
        <div className="text-sm font-medium">Notification</div>
        <div className="text-sm opacity-80">{message}</div>
      </div>
    </div>
  ) : null
}
