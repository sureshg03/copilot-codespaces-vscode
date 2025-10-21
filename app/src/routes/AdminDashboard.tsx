import { Card } from '../components/ui/Card'
import { useMemo, useState } from 'react'

export function AdminDashboard() {
  const [sortBy, setSortBy] = useState<'name'|'role'|'projects'>('name')
  const users = useMemo(() => {
    const data = [
      { name: 'Jane Cooper', role: 'Client', projects: 4 },
      { name: 'Sam Jones', role: 'Freelancer', projects: 7 },
      { name: 'Leslie Alexander', role: 'Admin', projects: 12 },
    ]
    return [...data].sort((a,b) => {
      if (sortBy === 'projects') return b.projects - a.projects
      return String(a[sortBy]).localeCompare(String(b[sortBy]))
    })
  }, [sortBy])
  return (
    <div className="container-responsive py-8">
      <h1 className="text-2xl font-semibold mb-6">Admin Dashboard</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-4 lg:col-span-2 overflow-x-auto">
          <h2 className="font-medium mb-2">Users</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-4"><button className="underline decoration-dotted" onClick={() => setSortBy('name')}>Name</button></th>
                <th className="py-2 pr-4"><button className="underline decoration-dotted" onClick={() => setSortBy('role')}>Role</button></th>
                <th className="py-2 pr-4"><button className="underline decoration-dotted" onClick={() => setSortBy('projects')}>Projects</button></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.name} className="border-b last:border-0">
                  <td className="py-2 pr-4">{u.name}</td>
                  <td className="py-2 pr-4">{u.role}</td>
                  <td className="py-2 pr-4">{u.projects}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card className="p-4">
          <h2 className="font-medium mb-2">AI Fraud Detection Summary</h2>
          <p className="text-sm opacity-80">
            No suspicious activities detected. Two late invoices flagged for manual review.
          </p>
        </Card>
      </div>
    </div>
  )
}
