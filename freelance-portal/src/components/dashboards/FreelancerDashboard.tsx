import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  DollarSign,
  Clock,
  CheckCircle2,
  TrendingUp,
  Calendar,
  Play,
  Pause,
  Sparkles,
  Upload,
} from "lucide-react";
import { mockTasks, mockAISummary, mockProjects } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";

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

interface KanbanColumn {
  id: string;
  title: string;
  tasks: typeof mockTasks;
}

export const FreelancerDashboard = () => {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timeLogged = 42.5;

  const totalEarnings = 45600;
  const monthlyEarnings = 8500;
  const completedTasks = mockTasks.filter((t) => t.status === "done").length;

  const kanbanColumns: KanbanColumn[] = [
    {
      id: "todo",
      title: "To Do",
      tasks: mockTasks.filter((t) => t.status === "todo"),
    },
    {
      id: "in_progress",
      title: "In Progress",
      tasks: mockTasks.filter((t) => t.status === "in_progress"),
    },
    {
      id: "done",
      title: "Done",
      tasks: mockTasks.filter((t) => t.status === "done"),
    },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-foreground">
          My Workspace 🚀
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage your tasks and track your progress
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
                    Total Earnings
                  </p>
                  <h3 className="text-3xl font-bold mt-2">
                    {formatCurrency(totalEarnings)}
                  </h3>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +{formatCurrency(monthlyEarnings)} this month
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
                    Hours Logged
                  </p>
                  <h3 className="text-3xl font-bold mt-2">{timeLogged}h</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    This week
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
                    Completed Tasks
                  </p>
                  <h3 className="text-3xl font-bold mt-2">{completedTasks}</h3>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Great progress!
                  </p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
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
                    {mockProjects.filter((p) => p.status === "in_progress").length}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    On schedule
                  </p>
                </div>
                <div className="h-12 w-12 bg-secondary rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Kanban Board */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timer Card */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center shadow-md">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Current Session</p>
                    <h3 className="text-3xl font-bold mt-1">2:34:18</h3>
                  </div>
                </div>
                <Button
                  size="lg"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="gap-2"
                >
                  {isTimerRunning ? (
                    <>
                      <Pause className="h-5 w-5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5" />
                      Start
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Kanban Board */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Task Board</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {kanbanColumns.map((column) => (
                <motion.div
                  key={column.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                    <h3 className="font-semibold">{column.title}</h3>
                    <Badge variant="outline">{column.tasks.length}</Badge>
                  </div>

                  <div className="space-y-3 min-h-[400px]">
                    {column.tasks.map((task) => (
                      <motion.div
                        key={task.id}
                        whileHover={{ scale: 1.02 }}
                        drag="y"
                        dragConstraints={{ top: 0, bottom: 0 }}
                        className="bg-white border border-border rounded-xl p-4 cursor-move hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-sm pr-2">
                            {task.title}
                          </h4>
                          <Badge
                            variant={
                              task.priority === "high"
                                ? "error"
                                : task.priority === "medium"
                                ? "info"
                                : "outline"
                            }
                            className="text-[10px] px-2 py-0"
                          >
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-3">
                          {task.project}
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                          <span>{task.assignee.split(" ")[0]}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Earnings & AI */}
        <div className="space-y-6">
          {/* AI Task Insights */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle>AI Task Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Recommendations:</h4>
                {mockAISummary.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Earnings Tracker */}
          <Card>
            <CardHeader>
              <CardTitle>Earnings Breakdown</CardTitle>
              <CardDescription>Monthly overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {mockProjects.slice(0, 3).map((project) => (
                  <div key={project.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{project.name}</span>
                      <span className="text-muted-foreground">
                        {formatCurrency(project.spent)}
                      </span>
                    </div>
                    <Progress
                      value={(project.spent / project.budget) * 100}
                      className="h-2"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total This Month</span>
                  <span className="text-2xl font-bold text-success">
                    {formatCurrency(monthlyEarnings)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle>This Week's Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Tasks Completed</span>
                  <span className="font-semibold">
                    {completedTasks}/{mockTasks.length}
                  </span>
                </div>
                <Progress value={(completedTasks / mockTasks.length) * 100} />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Hours Goal</span>
                  <span className="font-semibold">{timeLogged}/40h</span>
                </div>
                <Progress value={(timeLogged / 40) * 100} />
              </div>
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card className="bg-gradient-to-br from-info/10 to-transparent border-info/20">
            <CardHeader>
              <CardTitle>Upload Deliverables</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full gap-2">
                <Upload className="h-4 w-4" />
                Choose Files
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
