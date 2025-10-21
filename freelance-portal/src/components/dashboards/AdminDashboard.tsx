import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Users,
  DollarSign,
  FolderKanban,
  TrendingUp,
  Activity,
  AlertTriangle,
  Shield,
  BarChart3,
} from "lucide-react";
import {
  mockProjects,
  mockTeamMembers,
  mockAnalytics,
  mockTasks,
} from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export const AdminDashboard = () => {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-foreground">
          Admin Dashboard 👨‍💼
        </h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage all platform activities
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <motion.div variants={item}>
          <Card className="hover:-translate-y-1 transition-all cursor-pointer">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Total Users
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {mockTeamMembers.length * 4}
                  </h3>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12% this month
                  </p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="hover:-translate-y-1 transition-all cursor-pointer">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Total Revenue
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {formatCurrency(mockAnalytics.totalRevenue)}
                  </h3>
                  <p className="text-xs text-success mt-1">
                    +{formatCurrency(mockAnalytics.monthlyRevenue)} this month
                  </p>
                </div>
                <div className="h-12 w-12 bg-success/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="hover:-translate-y-1 transition-all cursor-pointer">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Active Projects
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {mockAnalytics.activeProjects}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {mockAnalytics.completedProjects} completed
                  </p>
                </div>
                <div className="h-12 w-12 bg-info/10 rounded-xl flex items-center justify-center">
                  <FolderKanban className="h-6 w-6 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="hover:-translate-y-1 transition-all cursor-pointer">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Platform Health
                  </p>
                  <h3 className="text-3xl font-bold mt-2">98.5%</h3>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <Activity className="h-3 w-3" />
                    All systems normal
                  </p>
                </div>
                <div className="h-12 w-12 bg-success/10 rounded-xl flex items-center justify-center">
                  <Activity className="h-6 w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* User Management */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage platform users</CardDescription>
                </div>
                <Button size="sm">Add User</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {/* Table Header */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-secondary rounded-xl text-sm font-semibold">
                  <div className="col-span-2">User</div>
                  <div>Role</div>
                  <div>Projects</div>
                  <div>Status</div>
                </div>

                {/* Table Rows */}
                {mockTeamMembers.map((member) => (
                  <motion.div
                    key={member.id}
                    whileHover={{ backgroundColor: "rgba(233, 228, 249, 0.3)" }}
                    className="grid grid-cols-5 gap-4 p-3 rounded-xl items-center border-b border-border last:border-0"
                  >
                    <div className="col-span-2 flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>{member.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {member.email}
                        </p>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {member.role}
                    </div>
                    <div className="text-sm font-medium">{member.projects}</div>
                    <div>
                      <Badge
                        variant={
                          member.status === "online"
                            ? "success"
                            : member.status === "away"
                            ? "info"
                            : "outline"
                        }
                      >
                        {member.status}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Project Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
              <CardDescription>All platform projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {/* Table Header */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-secondary rounded-xl text-sm font-semibold">
                  <div className="col-span-2">Project</div>
                  <div>Client</div>
                  <div>Status</div>
                  <div>Budget</div>
                </div>

                {/* Table Rows */}
                {mockProjects.map((project) => (
                  <div
                    key={project.id}
                    className="grid grid-cols-5 gap-4 p-3 rounded-xl items-center border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="col-span-2">
                      <p className="font-medium text-sm">{project.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {project.team.length} members
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {project.client}
                    </div>
                    <div>
                      <Badge
                        variant={
                          project.status === "completed"
                            ? "success"
                            : "info"
                        }
                      >
                        {project.status === "completed"
                          ? "Completed"
                          : "In Progress"}
                      </Badge>
                    </div>
                    <div className="text-sm font-medium">
                      {formatCurrency(project.budget)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Monitor */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Platform activity feed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  user: "Jane Smith",
                  action: "completed task",
                  target: "Design homepage mockup",
                  time: "5 minutes ago",
                },
                {
                  user: "John Doe",
                  action: "started project",
                  target: "E-commerce Platform Redesign",
                  time: "1 hour ago",
                },
                {
                  user: "Sarah Williams",
                  action: "uploaded file",
                  target: "API Documentation.pdf",
                  time: "2 hours ago",
                },
                {
                  user: "Tom Brown",
                  action: "commented on",
                  target: "Mobile App Development",
                  time: "3 hours ago",
                },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {activity.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">
                        {activity.action}
                      </span>{" "}
                      <span className="font-medium">{activity.target}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Analytics Summary */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <CardTitle>Analytics</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Team Utilization</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <h3 className="text-3xl font-bold">
                    {mockAnalytics.teamUtilization}%
                  </h3>
                  <span className="text-xs text-success">+5%</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Client Satisfaction
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <h3 className="text-3xl font-bold">
                    {mockAnalytics.clientSatisfaction}
                  </h3>
                  <span className="text-xs text-muted-foreground">/ 5.0</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Avg. Project Duration
                </p>
                <h3 className="text-3xl font-bold mt-1">
                  {mockAnalytics.averageProjectDuration} days
                </h3>
              </div>
            </CardContent>
          </Card>

          {/* System Alerts */}
          <Card className="border-error/20 bg-gradient-to-br from-error/5 to-transparent">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-error" />
                <CardTitle>System Alerts</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-white rounded-xl border border-error/20">
                <p className="font-semibold text-sm">Server Load High</p>
                <p className="text-xs text-muted-foreground mt-1">
                  CPU usage at 85%. Consider scaling.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  10 minutes ago
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-border">
                <p className="font-semibold text-sm">Backup Completed</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Daily backup finished successfully.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  2 hours ago
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card className="border-info/20 bg-gradient-to-br from-info/5 to-transparent">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-info" />
                <CardTitle>AI Fraud Detection</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <div className="h-16 w-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-8 w-8 text-success" />
                </div>
                <p className="font-semibold text-lg">All Clear</p>
                <p className="text-sm text-muted-foreground mt-1">
                  No suspicious activity detected
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Total Projects
                </span>
                <span className="font-bold">{mockAnalytics.totalProjects}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Completed Tasks
                </span>
                <span className="font-bold">
                  {mockTasks.filter((t) => t.status === "done").length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Active Users
                </span>
                <span className="font-bold">
                  {mockTeamMembers.filter((m) => m.status === "online").length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
