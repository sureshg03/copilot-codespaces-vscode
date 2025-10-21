import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { StatCard } from '@/components/shared/StatCard'
import { 
  Users, 
  FolderOpen, 
  DollarSign, 
  TrendingUp,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  UserPlus,
  AlertTriangle,
  Shield,
  Activity,
  BarChart3,
  Calendar
} from 'lucide-react'
import { mockUsers, mockProjects, mockAnalytics, mockAISummaries } from '@/data/mockData'
import { formatCurrency, formatDate } from '@/lib/utils'

export const AdminDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTab, setSelectedTab] = useState<'overview' | 'users' | 'projects' | 'analytics'>('overview')

  const totalUsers = mockUsers.length
  const activeUsers = mockUsers.filter(u => u.status === 'active').length
  const totalProjects = mockProjects.length
  const activeProjects = mockProjects.filter(p => p.status === 'active').length
  const totalRevenue = mockProjects.reduce((sum, p) => sum + p.spent, 0)

  const recentUsers = mockUsers.slice(0, 5)
  const recentProjects = mockProjects.slice(0, 5)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="w-4 h-4" /> },
  ]

  const getUserStatusVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'success'
      case 'inactive':
        return 'error'
      case 'pending':
        return 'warning'
      default:
        return 'outline'
    }
  }

  const getProjectStatusVariant = (status: string) => {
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

  const renderOverview = () => (
    <div className="space-y-6">
      {/* AI Fraud Detection */}
      <Card className="border-l-4 border-red-500 bg-gradient-to-r from-red-50 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span>AI Security Monitor</span>
            <Badge variant="error" className="ml-2">Alert System</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{mockAISummaries.projectRisks}</p>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={totalUsers}
          change={8}
          changeLabel="vs last month"
          trend="up"
          icon={<Users className="w-6 h-6" />}
          variant="info"
        />
        <StatCard
          title="Active Projects"
          value={activeProjects}
          change={15}
          changeLabel="vs last month"
          trend="up"
          icon={<FolderOpen className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change={22}
          changeLabel="vs last month"
          trend="up"
          icon={<DollarSign className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="Platform Health"
          value="99.9%"
          change={0.1}
          changeLabel="uptime"
          trend="up"
          icon={<Activity className="w-6 h-6" />}
          variant="default"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map(user => (
                <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                    <div>
                      <p className="font-medium text-sm text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={getUserStatusVariant(user.status)} className="text-xs">
                      {user.status}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {user.role}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.map(project => {
                const client = mockUsers.find(u => u.id === project.clientId)
                
                return (
                  <div key={project.id} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm text-gray-900">{project.title}</h4>
                      <Badge variant={getProjectStatusVariant(project.status)} className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center space-x-2">
                        {client && (
                          <Avatar src={client.avatar} name={client.name} size="sm" />
                        )}
                        <span>{client?.name}</span>
                      </div>
                      <span>{formatCurrency(project.budget)}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderUsers = () => (
    <div className="space-y-6">
      {/* Users Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
          <p className="text-gray-600">Manage all platform users and their permissions</p>
        </div>
        <Button className="flex items-center space-x-2">
          <UserPlus className="w-4 h-4" />
          <span>Add User</span>
        </Button>
      </div>

      {/* Users Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-900">User</th>
                  <th className="text-left p-4 font-medium text-gray-900">Role</th>
                  <th className="text-left p-4 font-medium text-gray-900">Status</th>
                  <th className="text-left p-4 font-medium text-gray-900">Join Date</th>
                  <th className="text-left p-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <Avatar src={user.avatar} name={user.name} size="sm" />
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline" className="capitalize">
                        {user.role}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant={getUserStatusVariant(user.status)} className="capitalize">
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-gray-600">
                      {formatDate(user.joinDate)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderProjects = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Project Management</h2>
          <p className="text-gray-600">Monitor and manage all platform projects</p>
        </div>
        <Button variant="outline" className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-900">Project</th>
                  <th className="text-left p-4 font-medium text-gray-900">Client</th>
                  <th className="text-left p-4 font-medium text-gray-900">Freelancer</th>
                  <th className="text-left p-4 font-medium text-gray-900">Status</th>
                  <th className="text-left p-4 font-medium text-gray-900">Budget</th>
                  <th className="text-left p-4 font-medium text-gray-900">Progress</th>
                  <th className="text-left p-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockProjects.map(project => {
                  const client = mockUsers.find(u => u.id === project.clientId)
                  const freelancer = mockUsers.find(u => u.id === project.freelancerId)
                  
                  return (
                    <tr key={project.id} className="hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-gray-900">{project.title}</p>
                          <p className="text-sm text-gray-600 line-clamp-1">{project.description}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        {client && (
                          <div className="flex items-center space-x-2">
                            <Avatar src={client.avatar} name={client.name} size="sm" />
                            <span className="text-sm">{client.name}</span>
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        {freelancer ? (
                          <div className="flex items-center space-x-2">
                            <Avatar src={freelancer.avatar} name={freelancer.name} size="sm" />
                            <span className="text-sm">{freelancer.name}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">Unassigned</span>
                        )}
                      </td>
                      <td className="p-4">
                        <Badge variant={getProjectStatusVariant(project.status)} className="capitalize">
                          {project.status}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="font-medium">{formatCurrency(project.budget)}</p>
                          <p className="text-sm text-gray-600">{formatCurrency(project.spent)} spent</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="w-20">
                          <div className="text-xs text-gray-600 mb-1">{project.progress}%</div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Platform Analytics</h2>
        <p className="text-gray-600">Comprehensive insights and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(mockAnalytics.totalRevenue)}
          change={18}
          changeLabel="vs last month"
          trend="up"
          icon={<DollarSign className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="Avg Project Value"
          value={formatCurrency(mockAnalytics.averageProjectValue)}
          change={5}
          changeLabel="vs last month"
          trend="up"
          icon={<TrendingUp className="w-6 h-6" />}
          variant="info"
        />
        <StatCard
          title="Client Satisfaction"
          value={`${mockAnalytics.clientSatisfaction}/5.0`}
          change={2}
          changeLabel="rating improvement"
          trend="up"
          icon={<Users className="w-6 h-6" />}
          variant="success"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{mockAISummaries.performanceInsights}</p>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Monitor and manage your freelance platform</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Last 30 days</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                selectedTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {selectedTab === 'overview' && renderOverview()}
      {selectedTab === 'users' && renderUsers()}
      {selectedTab === 'projects' && renderProjects()}
      {selectedTab === 'analytics' && renderAnalytics()}
    </div>
  )
}