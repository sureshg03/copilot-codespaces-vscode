import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Plus,
  Users,
  Clock,
  DollarSign,
  TrendingUp,
  FileText,
  MessageSquare,
  Sparkles,
  Calendar,
} from "lucide-react";
import { mockProjects, mockTasks, mockTeamMembers, mockAISummary, mockFiles } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export const ClientDashboard = () => {
  const activeProjects = mockProjects.filter((p) => p.status === "in_progress");
  const totalBudget = mockProjects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = mockProjects.reduce((sum, p) => sum + p.spent, 0);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-start"
      >
        <div>
          <h1 className="text-4xl font-bold text-foreground">
            Welcome back, Kristin 👋
          </h1>
          <p className="text-muted-foreground mt-2">
            Here's what's happening with your projects today
          </p>
        </div>
        <Button size="lg" className="gap-2">
          <Plus className="h-5 w-5" />
          New Project
        </Button>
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
                    Active Projects
                  </p>
                  <h3 className="text-3xl font-bold mt-2">{activeProjects.length}</h3>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +2 this month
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
                    Total Budget
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {formatCurrency(totalBudget)}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatCurrency(totalSpent)} spent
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
                    Tasks Completed
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {mockTasks.filter((t) => t.status === "done").length}
                  </h3>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12 this week
                  </p>
                </div>
                <div className="h-12 w-12 bg-info/10 rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6 text-info" />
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
                    Team Members
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {mockTeamMembers.length}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {mockTeamMembers.filter((m) => m.status === "online").length} online
                  </p>
                </div>
                <div className="h-12 w-12 bg-secondary rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Projects & Tasks */}
        <div className="lg:col-span-2 space-y-8">
          {/* AI Summary */}
          <motion.div variants={item} initial="hidden" animate="show">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <CardTitle>AI Daily Summary</CardTitle>
                </div>
                <CardDescription>Generated insights for today</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{mockAISummary.daily}</p>
                <div className="mt-4 space-y-2">
                  <h4 className="font-semibold text-sm">Key Insights:</h4>
                  {mockAISummary.projectInsights.map((insight, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                      <p className="text-muted-foreground">{insight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Active Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Active Projects</CardTitle>
              <CardDescription>Track your ongoing work</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeProjects.map((project) => (
                <motion.div
                  key={project.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 border border-border rounded-xl hover:border-primary/50 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{project.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {project.client}
                      </p>
                    </div>
                    <Badge variant="info">In Progress</Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex -space-x-2">
                        {project.team.slice(0, 3).map((member, i) => (
                          <Avatar key={i} className="border-2 border-white h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {member
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                        {project.team.length > 3 && (
                          <div className="h-8 w-8 rounded-full bg-secondary border-2 border-white flex items-center justify-center text-xs font-semibold">
                            +{project.team.length - 3}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(project.deadline).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Tasks Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Tasks</CardTitle>
              <CardDescription>Latest task updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockTasks.slice(0, 4).map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        task.status === "done"
                          ? "bg-success"
                          : task.status === "in_progress"
                          ? "bg-info"
                          : "bg-muted-foreground"
                      }`}
                    />
                    <div>
                      <p className="font-medium text-sm">{task.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {task.project}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      task.status === "done"
                        ? "success"
                        : task.status === "in_progress"
                        ? "info"
                        : "outline"
                    }
                  >
                    {task.status === "done"
                      ? "Done"
                      : task.status === "in_progress"
                      ? "In Progress"
                      : "To Do"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Team & Files */}
        <div className="space-y-8">
          {/* Team Members */}
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>Your active collaborators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockTeamMembers.slice(0, 5).map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="relative">
                    <Avatar>
                      <AvatarFallback>{member.avatar}</AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
                        member.status === "online"
                          ? "bg-success"
                          : member.status === "away"
                          ? "bg-yellow-500"
                          : "bg-muted-foreground"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">
                      ⭐ {member.rating}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Files */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Files</CardTitle>
              <CardDescription>Latest uploads</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {file.uploadedBy} • {file.size}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-gradient-to-br from-primary to-primary-700 text-white border-0">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="secondary" className="w-full justify-start gap-2">
                <MessageSquare className="h-4 w-4" />
                Send Message
              </Button>
              <Button variant="secondary" className="w-full justify-start gap-2">
                <FileText className="h-4 w-4" />
                Upload Files
              </Button>
              <Button variant="secondary" className="w-full justify-start gap-2">
                <Calendar className="h-4 w-4" />
                Schedule Meeting
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
