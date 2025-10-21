import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Calendar, DollarSign, User, MoreHorizontal } from 'lucide-react'
import type { Project } from '@/types'
import { mockUsers } from '@/data/mockData'
import { formatCurrency, formatDate } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  showActions?: boolean
  compact?: boolean
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  showActions = true, 
  compact = false 
}) => {
  const client = mockUsers.find(u => u.id === project.clientId)
  const freelancer = mockUsers.find(u => u.id === project.freelancerId)

  const getStatusVariant = (status: Project['status']) => {
    switch (status) {
      case 'active':
        return 'info'
      case 'completed':
        return 'success'
      case 'on-hold':
        return 'warning'
      case 'cancelled':
        return 'error'
      default:
        return 'outline'
    }
  }

  const getPriorityVariant = (priority: Project['priority']) => {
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

  if (compact) {
    return (
      <Card className="hover:shadow-medium transition-all duration-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900 truncate flex-1 mr-2">{project.title}</h3>
            <Badge variant={getStatusVariant(project.status)} className="text-xs">
              {project.status}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <Progress value={project.progress} showLabel className="text-xs" />
            
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>{formatCurrency(project.spent)} / {formatCurrency(project.budget)}</span>
              <span>{formatDate(project.endDate || project.startDate)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="hover:shadow-medium transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{project.title}</CardTitle>
            <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
          </div>
          {showActions && (
            <Button variant="ghost" size="icon" className="ml-2">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          )}
        </div>
        
        <div className="flex items-center space-x-2 mt-3">
          <Badge variant={getStatusVariant(project.status)}>
            {project.status}
          </Badge>
          <Badge variant={getPriorityVariant(project.priority)}>
            {project.priority}
          </Badge>
          {project.tags.slice(0, 2).map(tag => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{project.progress}%</span>
          </div>
          <Progress value={project.progress} />
        </div>

        {/* Budget */}
        <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-xl">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Budget</span>
          </div>
          <div className="text-right">
            <div className="font-semibold text-gray-900">
              {formatCurrency(project.spent)} / {formatCurrency(project.budget)}
            </div>
            <div className="text-xs text-gray-500">
              {((project.spent / project.budget) * 100).toFixed(0)}% used
            </div>
          </div>
        </div>

        {/* Team & Timeline */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="flex items-center space-x-2 text-gray-600 mb-1">
              <User className="w-4 h-4" />
              <span>Team</span>
            </div>
            <div className="flex items-center space-x-2">
              {client && (
                <Avatar src={client.avatar} name={client.name} size="sm" />
              )}
              {freelancer && (
                <Avatar src={freelancer.avatar} name={freelancer.name} size="sm" />
              )}
              <span className="text-xs text-gray-500">
                {freelancer ? freelancer.name : 'Unassigned'}
              </span>
            </div>
          </div>
          
          <div>
            <div className="flex items-center space-x-2 text-gray-600 mb-1">
              <Calendar className="w-4 h-4" />
              <span>Timeline</span>
            </div>
            <div className="text-xs text-gray-500">
              <div>{formatDate(project.startDate)}</div>
              {project.endDate && (
                <div>to {formatDate(project.endDate)}</div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}