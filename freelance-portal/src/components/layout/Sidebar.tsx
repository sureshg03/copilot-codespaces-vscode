import React from 'react'
import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  CheckSquare, 
  MessageSquare, 
  FileText, 
  Calendar, 
  BarChart3, 
  Settings,
  Briefcase,
  Clock,
  DollarSign,
  UserCheck,
  Activity
} from 'lucide-react'
import type { DashboardType } from '@/types'

interface SidebarProps {
  userRole: DashboardType
  activeSection: string
  onSectionChange: (section: string) => void
  collapsed?: boolean
}

const sidebarItems = {
  client: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'freelancers', label: 'Freelancers', icon: Users },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'files', label: 'Files', icon: FileText },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ],
  freelancer: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'My Projects', icon: Briefcase },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'timesheet', label: 'Timesheet', icon: Clock },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'files', label: 'Files', icon: FileText },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
  ],
  admin: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'freelancers', label: 'Freelancers', icon: UserCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  userRole, 
  activeSection, 
  onSectionChange, 
  collapsed = false 
}) => {
  const items = sidebarItems[userRole] || sidebarItems.client

  return (
    <aside className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    } flex flex-col h-full`}>
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-100">
        {!collapsed && (
          <div className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            {userRole === 'client' ? 'Client Portal' : 
             userRole === 'freelancer' ? 'Freelancer Hub' : 
             'Admin Panel'}
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`sidebar-item w-full ${isActive ? 'active' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={() => onSectionChange('settings')}
          className={`sidebar-item w-full ${activeSection === 'settings' ? 'active' : ''}`}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Settings</span>}
        </button>
      </div>
    </aside>
  )
}