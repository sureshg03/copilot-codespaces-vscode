import { Bell, Search, Settings, Moon, Sun } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useState } from "react";

export const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-16 bg-white border-b border-border px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm"
    >
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-700 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">F</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">FreelanceHub</h1>
        </div>

        <div className="relative w-96 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Find by name..."
            className="pl-10 bg-secondary/50 border-0"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setDarkMode(!darkMode)}
          className="hover:bg-secondary"
        >
          {darkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-secondary"
        >
          <Settings className="h-5 w-5" />
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-secondary relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]" variant="error">
              3
            </Badge>
          </Button>

          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-lg border border-border p-4 max-h-96 overflow-y-auto scrollbar-custom"
            >
              <h3 className="font-semibold mb-3">Notifications</h3>
              <div className="space-y-3">
                {[
                  {
                    title: "New task assigned",
                    message: "You've been assigned to 'Create API endpoints'",
                    time: "5m ago",
                  },
                  {
                    title: "Message from Jane",
                    message: "Hey team, I've uploaded the latest designs...",
                    time: "1h ago",
                  },
                  {
                    title: "Deadline approaching",
                    message: "Mobile App milestone due in 3 days",
                    time: "2h ago",
                  },
                ].map((notif, i) => (
                  <div
                    key={i}
                    className="p-3 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <p className="font-semibold text-sm">{notif.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {notif.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {notif.time}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">Kristin Watson</p>
            <p className="text-xs text-muted-foreground">Project Manager</p>
          </div>
          <Avatar>
            <AvatarImage src="" />
            <AvatarFallback>KW</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </motion.nav>
  );
};
