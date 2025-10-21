import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Home } from './routes/Home'
import { ClientDashboard } from './routes/ClientDashboard'
import { FreelancerDashboard } from './routes/FreelancerDashboard'
import { AdminDashboard } from './routes/AdminDashboard'
import { NotFound } from './routes/NotFound'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/client', element: <ClientDashboard /> },
      { path: '/freelancer', element: <FreelancerDashboard /> },
      { path: '/admin', element: <AdminDashboard /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
