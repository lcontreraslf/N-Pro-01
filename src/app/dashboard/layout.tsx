
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="min-h-full flex flex-col">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
