import { loadDashboardData } from "@/lib/loadDashboardData";
import DashboardClient from "@/components/DashboardClient";

export default async function Home() {
  const { dashboardData, errors, loadTime } = await loadDashboardData();

  return (
    <DashboardClient
      dashboardData={dashboardData}
      errors={errors}
      loadTime={loadTime}
    />
  );
}
