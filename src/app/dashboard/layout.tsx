
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="min-h-full flex flex-col">
          {children}
        </div>
      </main>
    </div>
  );
}
