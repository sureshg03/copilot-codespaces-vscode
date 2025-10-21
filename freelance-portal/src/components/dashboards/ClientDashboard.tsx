import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { StatCard } from '@/components/shared/StatCard'
import { ProjectCard } from '@/components/shared/ProjectCard'
import { 
  FolderOpen, 
  Users, 
  DollarSign, 
  Clock, 
  Plus,
  MessageSquare,
  FileText,
  Calendar,
  TrendingUp,
  Star,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { mockProjects, mockTasks, mockUsers, mockMessages, mockAISummaries } from '@/data/mockData'
import { formatCurrency, formatDate } from '@/lib/utils'

export const ClientDashboard: React.FC = () => {
  // Filter data for client view
  const clientId = '1' // Mock client ID
  const clientProjects = mockProjects.filter(p => p.clientId === clientId)
  const activeProjects = clientProjects.filter(p => p.status === 'active')
  const completedProjects = clientProjects.filter(p => p.status === 'completed')
  const totalBudget = clientProjects.reduce((sum, p) => sum + p.budget, 0)
  const totalSpent = clientProjects.reduce((sum, p) => sum + p.spent, 0)
  
  const recentTasks = mockTasks
    .filter(t => clientProjects.some(p => p.id === t.projectId))
    .slice(0, 5)
  
  const recentMessages = mockMessages.slice(0, 3)
  const freelancers = mockUsers.filter(u => u.role === 'freelancer')

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, John!</h1>
          <p className="text-gray-600 mt-1">Here's what's happening with your projects today.</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Button>
      </div>

      {/* AI Daily Summary */}
      <Card className="border-l-4 border-primary bg-gradient-to-r from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span>AI Daily Summary</span>
            <Badge variant="secondary" className="ml-2">Powered by AI</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{mockAISummaries.dailySummary}</p>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Projects"
          value={activeProjects.length}
          change={12}
          changeLabel="vs last month"
          trend="up"
          icon={<FolderOpen className="w-6 h-6" />}
          variant="info"
        />
        <StatCard
          title="Total Budget"
          value={formatCurrency(totalBudget)}
          change={8}
          changeLabel="vs last month"
          trend="up"
          icon={<DollarSign className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="Budget Spent"
          value={formatCurrency(totalSpent)}
          change={-5}
          changeLabel="under budget"
          trend="down"
          icon={<Clock className="w-6 h-6" />}
          variant="warning"
        />
        <StatCard
          title="Freelancers"
          value={freelancers.length}
          change={2}
          changeLabel="new this month"
          trend="up"
          icon={<Users className="w-6 h-6" />}
          variant="default"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Active Projects</CardTitle>
                <Button variant="outline" size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeProjects.slice(0, 3).map(project => (
                  <ProjectCard key={project.id} project={project} compact />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Create New Project
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Find Freelancers
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MessageSquare className="w-4 h-4 mr-2" />
                Send Message
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Freelancer Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Top Freelancers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {freelancers.slice(0, 3).map(freelancer => (
                  <div key={freelancer.id} className="flex items-center space-x-3">
                    <Avatar src={freelancer.avatar} name={freelancer.name} size="sm" />
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900">{freelancer.name}</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">4.9</span>
                      </div>
                    </div>
                    <Badge variant="success" className="text-xs">
                      Active
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Task Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTasks.map(task => {
                const project = mockProjects.find(p => p.id === task.projectId)
                const assignee = mockUsers.find(u => u.id === task.assigneeId)
                
                const getStatusIcon = (status: string) => {
                  switch (status) {
                    case 'done':
                      return <CheckCircle2 className="w-4 h-4 text-green-600" />
                    case 'in-progress':
                      return <Clock className="w-4 h-4 text-blue-600" />
                    default:
                      return <AlertCircle className="w-4 h-4 text-gray-400" />
                  }
                }

                return (
                  <div key={task.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl">
                    {getStatusIcon(task.status)}
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900">{task.title}</p>
                      <p className="text-xs text-gray-600">{project?.title}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2">
                          {assignee && (
                            <Avatar src={assignee.avatar} name={assignee.name} size="sm" />
                          )}
                          <span className="text-xs text-gray-500">{assignee?.name}</span>
                        </div>
                        <Badge 
                          variant={
                            task.status === 'done' ? 'success' :
                            task.status === 'in-progress' ? 'info' : 'outline'
                          }
                          className="text-xs"
                        >
                          {task.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Communication Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMessages.map(message => {
                const sender = mockUsers.find(u => u.id === message.senderId)
                
                return (
                  <div key={message.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl">
                    <Avatar src={sender?.avatar} name={sender?.name || 'Unknown'} size="sm" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm text-gray-900">{sender?.name}</p>
                        <span className="text-xs text-gray-500">
                          {formatDate(message.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{message.content}</p>
                      {message.type === 'file' && (
                        <div className="flex items-center space-x-1 mt-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-500">{message.fileName}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4">
              View All Messages
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}