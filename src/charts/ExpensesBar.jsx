import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { expensesVsSavings } from "../data/mockData";

export function ExpensesBar() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={expensesVsSavings} margin={{ left: -18, right: 12, top: 10, bottom: 0 }}>
        <XAxis dataKey="month" stroke="#94A3B8" tickLine={false} axisLine={false} />
        <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
          contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14 }}
        />
        <Bar dataKey="expenses" fill="#EF4444" radius={[8, 8, 0, 0]} />
        <Bar dataKey="savings" fill="#22C55E" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
