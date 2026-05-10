import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { spendingCategories } from "../data/mockData";

export function SpendingPie() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={spendingCategories} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={4}>
          {spendingCategories.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Spend"]}
          contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, color: "#fff" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
