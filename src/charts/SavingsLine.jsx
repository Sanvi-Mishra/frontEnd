import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { savingsTrend } from "../data/mockData";

export function SavingsLine() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={savingsTrend} margin={{ left: -18, right: 12, top: 10, bottom: 0 }}>
        <XAxis dataKey="month" stroke="#94A3B8" tickLine={false} axisLine={false} />
        <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(value, name) => [name === "savings" ? `₹${value.toLocaleString("en-IN")}` : value, name]}
          contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14 }}
        />
        <Line type="monotone" dataKey="savings" stroke="#22C55E" strokeWidth={3} dot={{ r: 4, fill: "#22C55E" }} />
        <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, fill: "#3B82F6" }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
