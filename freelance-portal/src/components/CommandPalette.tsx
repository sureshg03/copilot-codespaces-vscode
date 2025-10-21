import { useState, useEffect } from "react";
import { Command } from "cmdk";
import {
  Search,
  LayoutDashboard,
  Users,
  FolderKanban,
  MessageSquare,
  FileText,
  CalendarDays,
  Settings,
  BarChart3,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CommandPaletteProps {
  onNavigate: (view: string) => void;
}

const commands = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, keywords: ["home", "overview"] },
  { id: "projects", label: "Projects", icon: FolderKanban, keywords: ["work", "tasks"] },
  { id: "team", label: "Team", icon: Users, keywords: ["members", "people"] },
  { id: "messages", label: "Messages", icon: MessageSquare, keywords: ["chat", "communication"] },
  { id: "files", label: "Files", icon: FileText, keywords: ["documents", "uploads"] },
  { id: "calendar", label: "Calendar", icon: CalendarDays, keywords: ["schedule", "events"] },
  { id: "analytics", label: "Analytics", icon: BarChart3, keywords: ["stats", "reports"] },
  { id: "settings", label: "Settings", icon: Settings, keywords: ["preferences", "config"] },
];

export const CommandPalette = ({ onNavigate }: CommandPaletteProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSelect = (id: string) => {
    onNavigate(id);
    setOpen(false);
    setSearch("");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl"
          >
            <Command className="rounded-2xl border border-border bg-white shadow-2xl overflow-hidden">
              <div className="flex items-center border-b border-border px-4">
                <Search className="h-5 w-5 text-muted-foreground mr-3" />
                <Command.Input
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Type a command or search..."
                  className="flex h-14 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
                />
                <kbd className="pointer-events-none hidden h-6 select-none items-center gap-1 rounded border bg-secondary px-2 font-mono text-xs font-medium opacity-100 sm:flex">
                  <span className="text-xs">ESC</span>
                </kbd>
              </div>
              <Command.List className="max-h-96 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                  No results found.
                </Command.Empty>
                <Command.Group heading="Navigation" className="px-2 py-2">
                  <p className="text-xs font-semibold text-muted-foreground mb-2 px-2">
                    NAVIGATION
                  </p>
                  {commands.map((command) => {
                    const Icon = command.icon;
                    return (
                      <Command.Item
                        key={command.id}
                        value={`${command.label} ${command.keywords.join(" ")}`}
                        onSelect={() => handleSelect(command.id)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer hover:bg-primary hover:text-white transition-all aria-selected:bg-primary aria-selected:text-white mb-1"
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{command.label}</span>
                      </Command.Item>
                    );
                  })}
                </Command.Group>
              </Command.List>
              <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground flex items-center justify-between bg-secondary/30">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 bg-white rounded border border-border">↑</kbd>
                    <kbd className="px-2 py-1 bg-white rounded border border-border">↓</kbd>
                    <span className="ml-1">Navigate</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 bg-white rounded border border-border">↵</kbd>
                    <span className="ml-1">Select</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 bg-white rounded border border-border">⌘</kbd>
                  <kbd className="px-2 py-1 bg-white rounded border border-border">K</kbd>
                  <span className="ml-1">Toggle</span>
                </div>
              </div>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
