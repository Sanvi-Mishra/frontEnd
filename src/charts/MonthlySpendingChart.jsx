import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { monthlySpending } from "../data/mockData";

export function MonthlySpendingChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={monthlySpending} margin={{ left: -18, right: 12, top: 10, bottom: 0 }}>
        <XAxis dataKey="month" stroke="#94A3B8" tickLine={false} axisLine={false} />
        <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
          contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14 }}
        />
        <Area type="monotone" dataKey="food" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.45} />
        <Area type="monotone" dataKey="transport" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.45} />
        <Area type="monotone" dataKey="subscriptions" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.45} />
        <Area type="monotone" dataKey="education" stackId="1" stroke="#22C55E" fill="#22C55E" fillOpacity={0.45} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
