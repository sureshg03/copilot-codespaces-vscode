export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'client' | 'freelancer' | 'admin'
  status: 'active' | 'inactive' | 'pending'
  joinDate: string
}

export interface Project {
  id: string
  title: string
  description: string
  status: 'draft' | 'active' | 'completed' | 'cancelled' | 'on-hold'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  budget: number
  spent: number
  startDate: string
  endDate?: string
  clientId: string
  freelancerId?: string
  progress: number
  tags: string[]
}

export interface Task {
  id: string
  title: string
  description?: string
  status: 'todo' | 'in-progress' | 'review' | 'done'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  projectId: string
  assigneeId?: string
  dueDate?: string
  createdAt: string
  updatedAt: string
  timeEstimate?: number
  timeSpent?: number
}

export interface Message {
  id: string
  content: string
  senderId: string
  recipientId?: string
  projectId?: string
  timestamp: string
  type: 'text' | 'file' | 'system'
  fileUrl?: string
  fileName?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  userId: string
  read: boolean
  createdAt: string
  actionUrl?: string
}

export interface TimeEntry {
  id: string
  projectId: string
  taskId?: string
  userId: string
  description: string
  hours: number
  date: string
  billable: boolean
}

export interface File {
  id: string
  name: string
  url: string
  size: number
  type: string
  uploadedBy: string
  uploadedAt: string
  projectId?: string
  taskId?: string
}

export interface Invoice {
  id: string
  projectId: string
  clientId: string
  freelancerId: string
  amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  issueDate: string
  dueDate: string
  paidDate?: string
  items: InvoiceItem[]
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
}

export interface Analytics {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalRevenue: number
  monthlyRevenue: number
  totalHours: number
  averageProjectValue: number
  clientSatisfaction: number
}

export type DashboardType = 'client' | 'freelancer' | 'admin'