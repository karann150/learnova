import { mockDashboard } from "@/mocks/dashboard";
import type { DashboardData } from "@/types/dashboard";

// Replace with a fetch to `${import.meta.env.VITE_API_BASE_URL}/dashboard` once the endpoint exists.
export async function getDashboard(): Promise<DashboardData> {
  return mockDashboard;
}
