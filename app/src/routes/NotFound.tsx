import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="container-responsive py-16 text-center">
      <h1 className="text-3xl font-semibold mb-2">Page not found</h1>
      <p className="opacity-80 mb-6">The page you requested does not exist.</p>
      <Link className="px-4 py-2 rounded-2xl bg-primary text-white" to="/">Go home</Link>
    </div>
  )
}
