import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DashboardData } from "@/types/dashboard";

export function WeeklyActivity({ week }: { week: DashboardData["week"] }) {
  return (
    <div className="h-60 rounded-lg border bg-card p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={week} accessibilityLayer>
          <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
          <YAxis width={36} axisLine={false} tickLine={false} fontSize={12} unit="m" />
          <Tooltip cursor={{ fill: "var(--muted)" }} formatter={(value) => [`${value} min`, "Learning"]} />
          <Bar dataKey="minutes" fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
