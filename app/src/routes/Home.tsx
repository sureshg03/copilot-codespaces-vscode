import { Link } from 'react-router-dom'

export function Home() {
  return (
    <div className="container-responsive py-12">
      <div className="grid gap-6">
        <h1 className="text-3xl font-semibold">Client Portal for Freelancers</h1>
        <p className="opacity-80 max-w-2xl">
          Explore the static enterprise-grade demo dashboards. Choose a persona below.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/client" className="card p-6 hover:-translate-y-0.5 transition-transform">
            <h2 className="font-medium text-lg">Client Dashboard</h2>
            <p className="text-sm opacity-80">Projects overview, files, chat, AI summary.</p>
          </Link>
          <Link to="/freelancer" className="card p-6 hover:-translate-y-0.5 transition-transform">
            <h2 className="font-medium text-lg">Freelancer Dashboard</h2>
            <p className="text-sm opacity-80">Kanban, timesheet UI, earnings, AI insights.</p>
          </Link>
          <Link to="/admin" className="card p-6 hover:-translate-y-0.5 transition-transform">
            <h2 className="font-medium text-lg">Admin Dashboard</h2>
            <p className="text-sm opacity-80">Users, projects, analytics, activity.</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
