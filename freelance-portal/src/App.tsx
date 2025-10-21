import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layout } from '@/components/layout/Layout'
import { ClientDashboard } from '@/components/dashboards/ClientDashboard'
import { FreelancerDashboard } from '@/components/dashboards/FreelancerDashboard'
import { AdminDashboard } from '@/components/dashboards/AdminDashboard'
import { FileManager } from '@/components/shared/FileManager'
import { NotificationToast, useToast } from '@/components/shared/NotificationToast'
import type { DashboardType } from '@/types'

function App() {
  const [currentUserRole, setCurrentUserRole] = useState<DashboardType>('client')
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isLoading, setIsLoading] = useState(true)
  const { toasts, addToast, removeToast } = useToast()

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      addToast({
        type: 'success',
        title: 'Welcome!',
        message: 'FreelancePortal loaded successfully. Explore the different user roles using the demo switcher.',
        duration: 6000
      })
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // Demo mode switcher - in a real app this would be determined by authentication
  const handleRoleSwitch = (role: DashboardType) => {
    setCurrentUserRole(role)
    setActiveSection('dashboard')
    
    // Show role switch notification
    const roleNames = {
      client: 'Client',
      freelancer: 'Freelancer', 
      admin: 'Administrator'
    }
    
    addToast({
      type: 'info',
      title: `Switched to ${roleNames[role]} View`,
      message: `You are now viewing the platform as a ${roleNames[role].toLowerCase()}.`,
      duration: 3000
    })
  }

  const handleSectionChange = (section: string, id?: string) => {
    setActiveSection(section)
    // In a real app, this would handle navigation with router
    console.log(`Navigating to ${section}${id ? ` with id ${id}` : ''}`)
  }

  const renderDashboard = () => {
    switch (currentUserRole) {
      case 'client':
        return <ClientDashboard />
      case 'freelancer':
        return <FreelancerDashboard />
      case 'admin':
        return <AdminDashboard />
      default:
        return <ClientDashboard />
    }
  }

  const renderContent = () => {
    const pageVariants = {
      initial: { opacity: 0, y: 20 },
      in: { opacity: 1, y: 0 },
      out: { opacity: 0, y: -20 }
    }

    const pageTransition = {
      type: "tween" as const,
      ease: "anticipate" as const,
      duration: 0.4
    }

    switch (activeSection) {
      case 'dashboard':
        return (
          <motion.div
            key="dashboard"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            {renderDashboard()}
          </motion.div>
        )
      case 'files':
        return (
          <motion.div
            key="files"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="p-6"
          >
            <FileManager />
          </motion.div>
        )
      default:
        return (
          <motion.div
            key={activeSection}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="p-6"
          >
            <div className="text-center py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
              >
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-gray-900 mb-4"
              >
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600 mb-6"
              >
                This section is coming soon! For now, enjoy the comprehensive dashboard experience.
              </motion.p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveSection('dashboard')}
                className="btn-primary"
              >
                Back to Dashboard
              </motion.button>
            </div>
          </motion.div>
        )
    }
  }

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <span className="text-white font-bold text-lg">FP</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl font-semibold text-gray-900 mb-2"
          >
            FreelancePortal
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-600"
          >
            Loading your workspace...
          </motion.p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Notification Toasts */}
      <NotificationToast toasts={toasts} onRemove={removeToast} />

      {/* Demo Role Switcher - Remove in production */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="fixed top-20 right-6 z-40 bg-white rounded-2xl shadow-strong border border-gray-200 p-4"
      >
        <div className="text-xs font-medium text-gray-600 mb-2">Demo Mode</div>
        <div className="flex flex-col space-y-2">
          {[
            { role: 'client', label: 'Client View' },
            { role: 'freelancer', label: 'Freelancer View' },
            { role: 'admin', label: 'Admin View' }
          ].map(({ role, label }) => (
            <motion.button
              key={role}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRoleSwitch(role as DashboardType)}
              className={`px-3 py-1 rounded-xl text-xs font-medium transition-colors ${
                currentUserRole === role
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <Layout
        userRole={currentUserRole}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      >
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </Layout>
    </div>
  )
}

export default App