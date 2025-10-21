import React, { useState, useEffect } from 'react'
import { Search, ArrowRight, Hash, User, FolderOpen, CheckSquare } from 'lucide-react'
import { mockProjects, mockTasks, mockUsers } from '@/data/mockData'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onNavigate: (section: string, id?: string) => void
}

interface CommandItem {
  id: string
  title: string
  subtitle?: string
  type: 'navigation' | 'project' | 'task' | 'user'
  icon: React.ReactNode
  action: () => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  // Generate command items
  const generateCommands = (searchQuery: string): CommandItem[] => {
    const commands: CommandItem[] = []

    // Navigation commands
    const navigationCommands = [
      { id: 'dashboard', title: 'Dashboard', icon: <Hash className="w-4 h-4" /> },
      { id: 'projects', title: 'Projects', icon: <FolderOpen className="w-4 h-4" /> },
      { id: 'tasks', title: 'Tasks', icon: <CheckSquare className="w-4 h-4" /> },
      { id: 'messages', title: 'Messages', icon: <Hash className="w-4 h-4" /> },
    ]

    navigationCommands.forEach(nav => {
      if (nav.title.toLowerCase().includes(searchQuery.toLowerCase()) || searchQuery === '') {
        commands.push({
          id: nav.id,
          title: `Go to ${nav.title}`,
          type: 'navigation',
          icon: nav.icon,
          action: () => {
            onNavigate(nav.id)
            onClose()
          }
        })
      }
    })

    // Project commands
    mockProjects.forEach(project => {
      if (project.title.toLowerCase().includes(searchQuery.toLowerCase()) || searchQuery === '') {
        commands.push({
          id: project.id,
          title: project.title,
          subtitle: `Project • ${project.status}`,
          type: 'project',
          icon: <FolderOpen className="w-4 h-4" />,
          action: () => {
            onNavigate('projects', project.id)
            onClose()
          }
        })
      }
    })

    // Task commands
    mockTasks.forEach(task => {
      if (task.title.toLowerCase().includes(searchQuery.toLowerCase()) || searchQuery === '') {
        const project = mockProjects.find(p => p.id === task.projectId)
        commands.push({
          id: task.id,
          title: task.title,
          subtitle: `Task in ${project?.title} • ${task.status}`,
          type: 'task',
          icon: <CheckSquare className="w-4 h-4" />,
          action: () => {
            onNavigate('tasks', task.id)
            onClose()
          }
        })
      }
    })

    // User commands
    mockUsers.forEach(user => {
      if (user.name.toLowerCase().includes(searchQuery.toLowerCase()) || searchQuery === '') {
        commands.push({
          id: user.id,
          title: user.name,
          subtitle: `${user.role} • ${user.email}`,
          type: 'user',
          icon: <User className="w-4 h-4" />,
          action: () => {
            onNavigate('users', user.id)
            onClose()
          }
        })
      }
    })

    return commands.slice(0, 10) // Limit to 10 results
  }

  const commands = generateCommands(query)

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex(prev => Math.min(prev + 1, commands.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(prev => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (commands[selectedIndex]) {
            commands[selectedIndex].action()
          }
          break
        case 'Escape':
          e.preventDefault()
          onClose()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, commands, selectedIndex, onClose])

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-[10vh] z-50">
      <div className="bg-white rounded-2xl shadow-strong border border-gray-200 w-full max-w-lg mx-4 overflow-hidden animate-scale-in">
        {/* Search Input */}
        <div className="flex items-center px-4 py-3 border-b border-gray-100">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search for anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 outline-none text-gray-900 placeholder-gray-500"
            autoFocus
          />
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto scrollbar-custom">
          {commands.length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500">
              <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p>No results found</p>
            </div>
          ) : (
            <div className="py-2">
              {commands.map((command, index) => (
                <button
                  key={command.id}
                  onClick={command.action}
                  className={`w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                    index === selectedIndex ? 'bg-primary/5 border-r-2 border-primary' : ''
                  }`}
                >
                  <div className="mr-3 text-gray-400">
                    {command.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{command.title}</div>
                    {command.subtitle && (
                      <div className="text-sm text-gray-500">{command.subtitle}</div>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>esc Close</span>
          </div>
          <div>
            Ctrl+K to open
          </div>
        </div>
      </div>
    </div>
  )
}