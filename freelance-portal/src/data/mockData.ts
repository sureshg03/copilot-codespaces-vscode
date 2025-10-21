import type { User, Project, Task, Message, Notification, TimeEntry, Analytics } from '@/types'

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'client',
    status: 'active',
    joinDate: '2024-01-15'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@freelancer.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'freelancer',
    status: 'active',
    joinDate: '2024-02-01'
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike@freelancer.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'freelancer',
    status: 'active',
    joinDate: '2024-01-20'
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@portal.com',
    role: 'admin',
    status: 'active',
    joinDate: '2024-01-01'
  }
]

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Website Redesign',
    description: 'Complete redesign of the company e-commerce platform with modern UI/UX',
    status: 'active',
    priority: 'high',
    budget: 15000,
    spent: 8500,
    startDate: '2024-03-01',
    endDate: '2024-05-15',
    clientId: '1',
    freelancerId: '2',
    progress: 65,
    tags: ['Web Design', 'E-commerce', 'React']
  },
  {
    id: '2',
    title: 'Mobile App Development',
    description: 'Native iOS and Android app for customer engagement',
    status: 'active',
    priority: 'medium',
    budget: 25000,
    spent: 12000,
    startDate: '2024-02-15',
    endDate: '2024-06-30',
    clientId: '1',
    freelancerId: '3',
    progress: 45,
    tags: ['Mobile', 'iOS', 'Android', 'React Native']
  },
  {
    id: '3',
    title: 'Brand Identity Package',
    description: 'Complete brand identity including logo, guidelines, and marketing materials',
    status: 'completed',
    priority: 'low',
    budget: 5000,
    spent: 4800,
    startDate: '2024-01-10',
    endDate: '2024-02-28',
    clientId: '1',
    freelancerId: '2',
    progress: 100,
    tags: ['Branding', 'Design', 'Marketing']
  }
]

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design homepage mockups',
    description: 'Create high-fidelity mockups for the new homepage design',
    status: 'done',
    priority: 'high',
    projectId: '1',
    assigneeId: '2',
    dueDate: '2024-03-15',
    createdAt: '2024-03-01',
    updatedAt: '2024-03-14',
    timeEstimate: 16,
    timeSpent: 14
  },
  {
    id: '2',
    title: 'Implement responsive navigation',
    description: 'Build responsive navigation component with mobile menu',
    status: 'in-progress',
    priority: 'high',
    projectId: '1',
    assigneeId: '2',
    dueDate: '2024-03-25',
    createdAt: '2024-03-10',
    updatedAt: '2024-03-20',
    timeEstimate: 12,
    timeSpent: 8
  },
  {
    id: '3',
    title: 'Set up payment gateway',
    description: 'Integrate Stripe payment system for checkout process',
    status: 'todo',
    priority: 'medium',
    projectId: '1',
    assigneeId: '2',
    dueDate: '2024-04-05',
    createdAt: '2024-03-15',
    updatedAt: '2024-03-15',
    timeEstimate: 20,
    timeSpent: 0
  },
  {
    id: '4',
    title: 'User authentication system',
    description: 'Implement login, registration, and password reset functionality',
    status: 'review',
    priority: 'high',
    projectId: '2',
    assigneeId: '3',
    dueDate: '2024-03-30',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-18',
    timeEstimate: 24,
    timeSpent: 22
  }
]

export const mockMessages: Message[] = [
  {
    id: '1',
    content: 'Hi Sarah, I reviewed the homepage designs and they look great! Just a few minor adjustments needed.',
    senderId: '1',
    recipientId: '2',
    projectId: '1',
    timestamp: '2024-03-20T10:30:00Z',
    type: 'text'
  },
  {
    id: '2',
    content: 'Thanks John! I\'ll make those changes today. Could you be more specific about the adjustments?',
    senderId: '2',
    recipientId: '1',
    projectId: '1',
    timestamp: '2024-03-20T11:15:00Z',
    type: 'text'
  },
  {
    id: '3',
    content: 'Updated_Homepage_Design_v2.figma',
    senderId: '2',
    recipientId: '1',
    projectId: '1',
    timestamp: '2024-03-20T14:30:00Z',
    type: 'file',
    fileUrl: '#',
    fileName: 'Updated_Homepage_Design_v2.figma'
  }
]

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New task assigned',
    message: 'You have been assigned a new task: "Set up payment gateway"',
    type: 'info',
    userId: '2',
    read: false,
    createdAt: '2024-03-20T09:00:00Z',
    actionUrl: '/projects/1/tasks/3'
  },
  {
    id: '2',
    title: 'Payment received',
    message: 'Payment of $2,500 has been received for project "Brand Identity Package"',
    type: 'success',
    userId: '2',
    read: false,
    createdAt: '2024-03-19T16:30:00Z'
  },
  {
    id: '3',
    title: 'Deadline approaching',
    message: 'Task "Implement responsive navigation" is due in 2 days',
    type: 'warning',
    userId: '2',
    read: true,
    createdAt: '2024-03-18T08:00:00Z'
  }
]

export const mockTimeEntries: TimeEntry[] = [
  {
    id: '1',
    projectId: '1',
    taskId: '1',
    userId: '2',
    description: 'Working on homepage mockups',
    hours: 4,
    date: '2024-03-20',
    billable: true
  },
  {
    id: '2',
    projectId: '1',
    taskId: '2',
    userId: '2',
    description: 'Implementing navigation component',
    hours: 6,
    date: '2024-03-20',
    billable: true
  },
  {
    id: '3',
    projectId: '2',
    taskId: '4',
    userId: '3',
    description: 'Setting up authentication flow',
    hours: 8,
    date: '2024-03-20',
    billable: true
  }
]

export const mockAnalytics: Analytics = {
  totalProjects: 15,
  activeProjects: 8,
  completedProjects: 7,
  totalRevenue: 125000,
  monthlyRevenue: 18500,
  totalHours: 1250,
  averageProjectValue: 8333,
  clientSatisfaction: 4.8
}

// AI-generated mock summaries
export const mockAISummaries = {
  dailySummary: "Today's highlights: Sarah completed the homepage mockups ahead of schedule and received excellent client feedback. Mike made significant progress on the authentication system with 95% test coverage. Two new project inquiries received from potential clients in the fintech sector.",
  
  taskInsights: "Based on current velocity, the e-commerce redesign project is on track for early completion. Recommend allocating additional resources to the mobile app authentication module to prevent potential delays. Payment gateway integration shows low complexity and can be fast-tracked.",
  
  chatSummary: "Recent conversations show high client satisfaction with design deliverables. Main discussion points: homepage layout adjustments (resolved), payment gateway preferences (Stripe confirmed), and timeline optimization for mobile app features.",
  
  projectRisks: "Low risk detected across active projects. E-commerce project showing 15% buffer in timeline. Mobile app project requires attention on API integration phase. No budget overruns detected.",
  
  performanceInsights: "Team productivity up 23% this month. Sarah's design delivery rate improved significantly. Mike's code quality metrics excellent with 0 critical issues. Client response time averaging 2.3 hours - exceeding SLA targets."
}