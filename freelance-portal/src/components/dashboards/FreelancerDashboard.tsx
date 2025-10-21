import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { StatCard } from '@/components/shared/StatCard'
import { KanbanBoard } from '@/components/shared/KanbanBoard'
import { 
  CheckSquare, 
  Clock, 
  DollarSign, 
  TrendingUp,
  Play,
  Pause,
  Square,
  Calendar,
  FileText,
  MessageSquare,
  Star,
  Target,
  Zap,
  Plus
} from 'lucide-react'
import { mockTasks, mockProjects, mockUsers, mockTimeEntries, mockAISummaries } from '@/data/mockData'
import { formatCurrency, formatDate, formatTime } from '@/lib/utils'

export const FreelancerDashboard: React.FC = () => {
  const [activeTimer, setActiveTimer] = useState<string | null>(null)
  const [timerTime, setTimerTime] = useState(0)
  
  // Mock freelancer data
  const freelancerId = '2'
  const freelancer = mockUsers.find(u => u.id === freelancerId)
  const freelancerProjects = mockProjects.filter(p => p.freelancerId === freelancerId)
  const freelancerTasks = mockTasks.filter(t => 
    freelancerProjects.some(p => p.id === t.projectId)
  )
  
  const activeTasks = freelancerTasks.filter(t => t.status === 'in-progress')
  const completedTasks = freelancerTasks.filter(t => t.status === 'done')
  const totalHours = mockTimeEntries
    .filter(entry => entry.userId === freelancerId)
    .reduce((sum, entry) => sum + entry.hours, 0)
  
  const monthlyEarnings = 4250 // Mock earnings
  const weeklyHours = 32 // Mock weekly hours

  const handleTaskMove = (taskId: string, newStatus: any) => {
    console.log(`Moving task ${taskId} to ${newStatus}`)
    // In a real app, this would update the task status
  }

  const handleTaskClick = (task: any) => {
    console.log('Task clicked:', task)
    // In a real app, this would open task details
  }

  const toggleTimer = (taskId?: string) => {
    if (activeTimer) {
      setActiveTimer(null)
      setTimerTime(0)
    } else if (taskId) {
      setActiveTimer(taskId)
      // Start timer logic
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good morning, Sarah!</h1>
          <p className="text-gray-600 mt-1">Ready to make today productive? You have {activeTasks.length} tasks in progress.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Schedule</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Log Time</span>
          </Button>
        </div>
      </div>

      {/* AI Task Insights */}
      <Card className="border-l-4 border-primary bg-gradient-to-r from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span>AI Task Insights</span>
            <Badge variant="secondary" className="ml-2">Smart Recommendations</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{mockAISummaries.taskInsights}</p>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Tasks"
          value={activeTasks.length}
          change={15}
          changeLabel="vs last week"
          trend="up"
          icon={<CheckSquare className="w-6 h-6" />}
          variant="info"
        />
        <StatCard
          title="Hours This Week"
          value={weeklyHours}
          change={8}
          changeLabel="vs last week"
          trend="up"
          icon={<Clock className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="Monthly Earnings"
          value={formatCurrency(monthlyEarnings)}
          change={12}
          changeLabel="vs last month"
          trend="up"
          icon={<DollarSign className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="Completed Tasks"
          value={completedTasks.length}
          change={22}
          changeLabel="vs last week"
          trend="up"
          icon={<Target className="w-6 h-6" />}
          variant="default"
        />
      </div>

      {/* Timer Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Time Tracker</span>
            </div>
            <div className="flex items-center space-x-2">
              {activeTimer && (
                <Badge variant="success" className="animate-pulse">
                  Recording
                </Badge>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-mono font-bold text-gray-900">
                {Math.floor(timerTime / 3600).toString().padStart(2, '0')}:
                {Math.floor((timerTime % 3600) / 60).toString().padStart(2, '0')}:
                {(timerTime % 60).toString().padStart(2, '0')}
              </div>
              {activeTimer && (
                <div className="text-sm text-gray-600">
                  Working on: {mockTasks.find(t => t.id === activeTimer)?.title}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={activeTimer ? "outline" : "default"}
                size="sm"
                onClick={() => toggleTimer(activeTasks[0]?.id)}
                className="flex items-center space-x-2"
              >
                {activeTimer ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Start</span>
                  </>
                )}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setTimerTime(0)}>
                <Square className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Kanban Board */}
      <Card className="h-[600px]">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Task Board</span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                Filter
              </Button>
              <Button variant="outline" size="sm">
                Sort
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="h-full pb-6">
          <KanbanBoard 
            tasks={freelancerTasks}
            onTaskMove={handleTaskMove}
            onTaskClick={handleTaskClick}
          />
        </CardContent>
      </Card>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {freelancerProjects.slice(0, 3).map(project => {
                const client = mockUsers.find(u => u.id === project.clientId)
                
                return (
                  <div key={project.id} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm text-gray-900">{project.title}</h4>
                      <Badge variant="info" className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                    <Progress value={project.progress} className="mb-2" />
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center space-x-2">
                        {client && (
                          <Avatar src={client.avatar} name={client.name} size="sm" />
                        )}
                        <span>{client?.name}</span>
                      </div>
                      <span>{project.progress}% complete</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Earnings Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Earnings This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">{formatCurrency(monthlyEarnings)}</div>
                <div className="text-sm text-gray-600">Total earnings</div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
                  <span className="text-sm text-gray-700">Completed Projects</span>
                  <span className="font-semibold text-green-700">{formatCurrency(3200)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                  <span className="text-sm text-gray-700">Hourly Work</span>
                  <span className="font-semibold text-blue-700">{formatCurrency(1050)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-700">Pending</span>
                  <span className="font-semibold text-gray-700">{formatCurrency(850)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Client Feedback */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Avatar name="John Smith" size="sm" />
                    <span className="text-sm font-medium text-gray-900">John Smith</span>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600">
                  "Excellent work on the homepage design. Very professional and delivered on time!"
                </p>
                <p className="text-xs text-gray-400 mt-1">E-commerce Website Redesign</p>
              </div>
              
              <div className="p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Avatar name="Mike Chen" size="sm" />
                    <span className="text-sm font-medium text-gray-900">Mike Chen</span>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600">
                  "Great communication and quality work. Looking forward to the next project!"
                </p>
                <p className="text-xs text-gray-400 mt-1">Brand Identity Package</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}