import React, { useState, useEffect } from 'react'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import { CommandPalette } from './CommandPalette'
import type { DashboardType } from '@/types'
import { mockUsers } from '@/data/mockData'

interface LayoutProps {
  children: React.ReactNode
  userRole: DashboardType
  activeSection: string
  onSectionChange: (section: string, id?: string) => void
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  userRole, 
  activeSection, 
  onSectionChange 
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  
  // Mock current user - in a real app this would come from auth context
  const currentUser = mockUsers.find(user => user.role === userRole) || mockUsers[0]

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command palette shortcut
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(true)
      }
      
      // Sidebar toggle shortcut
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault()
        setSidebarCollapsed(!sidebarCollapsed)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [sidebarCollapsed])

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Navbar */}
      <Navbar 
        currentUser={currentUser}
        onCommandPaletteOpen={() => setCommandPaletteOpen(true)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          userRole={userRole}
          activeSection={activeSection}
          onSectionChange={onSectionChange}
          collapsed={sidebarCollapsed}
        />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={onSectionChange}
      />
    </div>
  )
}