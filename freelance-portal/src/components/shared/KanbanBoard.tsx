import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { 
  Clock, 
  Calendar, 
  Flag, 
  MoreHorizontal,
  Plus,
  CheckCircle2,
  AlertCircle,
  PlayCircle
} from 'lucide-react'
import type { Task, Project } from '@/types'
import { mockTasks, mockProjects, mockUsers } from '@/data/mockData'
import { formatDate } from '@/lib/utils'

interface KanbanBoardProps {
  tasks?: Task[]
  onTaskMove?: (taskId: string, newStatus: Task['status']) => void
  onTaskClick?: (task: Task) => void
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  tasks = mockTasks, 
  onTaskMove,
  onTaskClick 
}) => {
  const [draggedTask, setDraggedTask] = useState<string | null>(null)

  const columns = [
    { 
      id: 'todo' as Task['status'], 
      title: 'To Do', 
      icon: <AlertCircle className="w-4 h-4" />,
      color: 'bg-gray-100 text-gray-700'
    },
    { 
      id: 'in-progress' as Task['status'], 
      title: 'In Progress', 
      icon: <PlayCircle className="w-4 h-4" />,
      color: 'bg-blue-100 text-blue-700'
    },
    { 
      id: 'review' as Task['status'], 
      title: 'Review', 
      icon: <Clock className="w-4 h-4" />,
      color: 'bg-yellow-100 text-yellow-700'
    },
    { 
      id: 'done' as Task['status'], 
      title: 'Done', 
      icon: <CheckCircle2 className="w-4 h-4" />,
      color: 'bg-green-100 text-green-700'
    }
  ]

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status)
  }

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-red-500 bg-red-50'
      case 'high':
        return 'border-l-orange-500 bg-orange-50'
      case 'medium':
        return 'border-l-blue-500 bg-blue-50'
      default:
        return 'border-l-gray-500 bg-gray-50'
    }
  }

  const getPriorityBadgeVariant = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'error'
      case 'high':
        return 'warning'
      case 'medium':
        return 'info'
      default:
        return 'outline'
    }
  }

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault()
    if (draggedTask && onTaskMove) {
      onTaskMove(draggedTask, status)
    }
    setDraggedTask(null)
  }

  const TaskCard: React.FC<{ task: Task }> = ({ task }) => {
    const project = mockProjects.find(p => p.id === task.projectId)
    const assignee = mockUsers.find(u => u.id === task.assigneeId)

    return (
      <Card 
        className={`cursor-pointer transition-all duration-200 hover:shadow-medium border-l-4 ${getPriorityColor(task.priority)} ${
          draggedTask === task.id ? 'opacity-50' : ''
        }`}
        draggable
        onDragStart={(e) => handleDragStart(e, task.id)}
        onClick={() => onTaskClick?.(task)}
      >
        <CardContent className="p-4">
          {/* Task Header */}
          <div className="flex items-start justify-between mb-3">
            <h4 className="font-medium text-sm text-gray-900 line-clamp-2 flex-1">
              {task.title}
            </h4>
            <Button variant="ghost" size="icon" className="w-6 h-6 ml-2">
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </div>

          {/* Task Description */}
          {task.description && (
            <p className="text-xs text-gray-600 mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Project Badge */}
          {project && (
            <Badge variant="outline" className="text-xs mb-3">
              {project.title}
            </Badge>
          )}

          {/* Priority and Time */}
          <div className="flex items-center justify-between mb-3">
            <Badge variant={getPriorityBadgeVariant(task.priority)} className="text-xs">
              {task.priority}
            </Badge>
            {task.timeEstimate && (
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{task.timeEstimate}h</span>
              </div>
            )}
          </div>

          {/* Due Date */}
          {task.dueDate && (
            <div className="flex items-center space-x-1 text-xs text-gray-500 mb-3">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(task.dueDate)}</span>
            </div>
          )}

          {/* Assignee */}
          {assignee && (
            <div className="flex items-center space-x-2">
              <Avatar src={assignee.avatar} name={assignee.name} size="sm" />
              <span className="text-xs text-gray-600">{assignee.name}</span>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
        {columns.map(column => {
          const columnTasks = getTasksByStatus(column.id)
          
          return (
            <div
              key={column.id}
              className="flex flex-col h-full"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              {/* Column Header */}
              <div className={`rounded-2xl p-4 mb-4 ${column.color}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {column.icon}
                    <h3 className="font-semibold text-sm">{column.title}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {columnTasks.length}
                    </Badge>
                    <Button variant="ghost" size="icon" className="w-6 h-6">
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Column Content */}
              <div className="flex-1 space-y-3 overflow-y-auto scrollbar-custom">
                {columnTasks.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
                
                {columnTasks.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-2">
                      {column.icon}
                    </div>
                    <p className="text-sm">No tasks</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}