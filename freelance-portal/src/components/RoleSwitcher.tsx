import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface RoleSwitcherProps {
  currentRole: "client" | "freelancer" | "admin";
  onRoleChange: (role: "client" | "freelancer" | "admin") => void;
}

export const RoleSwitcher = ({ currentRole, onRoleChange }: RoleSwitcherProps) => {
  const roles = [
    { id: "client" as const, label: "Client", icon: Users, color: "bg-primary" },
    { id: "freelancer" as const, label: "Freelancer", icon: Briefcase, color: "bg-info" },
    { id: "admin" as const, label: "Admin", icon: Shield, color: "bg-success" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <Card className="shadow-2xl border-2 border-primary/20">
        <CardContent className="p-4">
          <p className="text-xs font-semibold text-muted-foreground mb-3 text-center">
            SWITCH ROLE
          </p>
          <div className="flex gap-2">
            {roles.map((role) => {
              const Icon = role.icon;
              const isActive = currentRole === role.id;

              return (
                <Button
                  key={role.id}
                  onClick={() => onRoleChange(role.id)}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className="gap-2 relative"
                >
                  <Icon className="h-4 w-4" />
                  {role.label}
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
