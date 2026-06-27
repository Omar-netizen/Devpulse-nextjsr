import { loadDashboardData } from "@/lib/loadDashboardData";
import DashboardClient from "@/components/DashboardClient";
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default async function Home() {
  const { dashboardData, errors, loadTime } = await loadDashboardData();

  return (
    <ProtectedRoute>
      <DashboardClient
        dashboardData={dashboardData}
        errors={errors}
        loadTime={loadTime}
      />
    </ProtectedRoute>
  );
}

   