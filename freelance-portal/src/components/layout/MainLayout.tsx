import { useState } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { ClientDashboard } from "@/components/dashboards/ClientDashboard";
import { FreelancerDashboard } from "@/components/dashboards/FreelancerDashboard";
import { AdminDashboard } from "@/components/dashboards/AdminDashboard";
import { CommandPalette } from "@/components/CommandPalette";
import { RoleSwitcher } from "@/components/RoleSwitcher";

export const MainLayout = () => {
  const [activeView, setActiveView] = useState("dashboard");
  const [userRole, setUserRole] = useState<"client" | "freelancer" | "admin">("client");

  const renderDashboard = () => {
    if (activeView === "dashboard") {
      switch (userRole) {
        case "client":
          return <ClientDashboard />;
        case "freelancer":
          return <FreelancerDashboard />;
        case "admin":
          return <AdminDashboard />;
        default:
          return <ClientDashboard />;
      }
    }

    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold">
          {activeView.charAt(0).toUpperCase() + activeView.slice(1)}
        </h1>
        <p className="text-muted-foreground mt-2">
          This section is under development
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <CommandPalette onNavigate={setActiveView} />
      <RoleSwitcher currentRole={userRole} onRoleChange={setUserRole} />
      <Navbar />
      <div className="flex">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        <main className="flex-1 scrollbar-custom overflow-auto h-[calc(100vh-4rem)]">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};
