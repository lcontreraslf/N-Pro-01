import { Navigate, Route, Routes } from 'react-router-dom';

import HomePage from '@/app/page';
import DashboardLayout from '@/app/dashboard/layout';
import DashboardPage from '@/app/dashboard/page';
import ClientsPage from '@/app/dashboard/clients/page';
import ProjectsPage from '@/app/dashboard/projects/page';
import SettingsPage from '@/app/dashboard/settings/page';
import TimeTrackingPage from '@/app/dashboard/time/page';
import UsersPage from '@/app/dashboard/users/page';

function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-8">
      <div className="max-w-md w-full space-y-3 text-center">
        <h1 className="text-3xl font-bold text-white">404</h1>
        <p className="text-slate-400">La página solicitada no existe.</p>
      </div>
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="time" element={<TimeTrackingPage />} />
        <Route path="users" element={<UsersPage />} />
      </Route>

      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

