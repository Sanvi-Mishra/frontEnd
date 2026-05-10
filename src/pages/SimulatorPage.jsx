import { Lightbulb, SlidersHorizontal, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedCard } from "../components/AnimatedCard";
import { CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

function Range({ label, value, min, max, step, suffix = "", onChange }) {
  return (
    <label className="block rounded-2xl border border-white/10 bg-white/6 p-5">
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-white">{label}</span>
        <span className="rounded-full bg-white/8 px-3 py-1 text-sm font-bold text-blue-100">
          {suffix === "₹" ? "₹" : ""}
          {value.toLocaleString("en-IN")}
          {suffix !== "₹" ? suffix : ""}
        </span>
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-primary"
      />
    </label>
  );
}

export function SimulatorPage() {
  const [monthlySavings, setMonthlySavings] = useState(7800);
  const [foodSpend, setFoodSpend] = useState(6200);
  const [entertainmentSpend, setEntertainmentSpend] = useState(3500);
  const [billConsistency, setBillConsistency] = useState(88);

  const predicted = useMemo(() => {
    const savingsImpact = (monthlySavings - 5000) / 120;
    const foodImpact = (5500 - foodSpend) / 170;
    const entertainmentImpact = (2800 - entertainmentSpend) / 95;
    const billImpact = (billConsistency - 80) * 1.4;
    return Math.max(520, Math.min(870, Math.round(718 + savingsImpact + foodImpact + entertainmentImpact + billImpact)));
  }, [monthlySavings, foodSpend, entertainmentSpend, billConsistency]);

  const suggestions = [
    entertainmentSpend > 2800 ? `If you reduce entertainment expenses by 20%, your score may improve by ${Math.round(entertainmentSpend / 100)} points.` : "Entertainment spend is within a healthy student range.",
    foodSpend > 5200 ? "Moving two food delivery orders per week to campus meals may reduce volatility." : "Food delivery spending is controlled and supports a stable profile.",
    billConsistency < 95 ? "Enable auto-pay reminders to lift bill payment reliability above 95%." : "Bill payment consistency is excellent and strongly supports approval readiness.",
    monthlySavings < 9000 ? "Automating an extra ₹1,500 into savings can raise your predicted score trend." : "Savings behavior is already a major score strength.",
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="glass rounded-2xl p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Simulator</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Credit Score Simulator</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Adjust everyday student money behaviors and preview how CredSense would project future credit readiness.</p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
        <AnimatedCard>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-primary" /> Scenario controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Range label="Monthly Savings" value={monthlySavings} min={1000} max={20000} step={500} suffix="₹" onChange={setMonthlySavings} />
            <Range label="Food Delivery Spending" value={foodSpend} min={1000} max={14000} step={250} suffix="₹" onChange={setFoodSpend} />
            <Range label="Entertainment Spending" value={entertainmentSpend} min={500} max={10000} step={250} suffix="₹" onChange={setEntertainmentSpend} />
            <Range label="Bill Payment Consistency" value={billConsistency} min={40} max={100} step={1} suffix="%" onChange={setBillConsistency} />
          </CardContent>
        </AnimatedCard>

        <AnimatedCard>
          <CardHeader>
            <CardTitle>Predicted Future Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid place-items-center rounded-2xl bg-slate-950/55 p-8">
              <div className="grid h-56 w-56 place-items-center rounded-full bg-[conic-gradient(#22C55E_0_78%,rgba(255,255,255,.08)_78%_100%)] p-4">
                <div className="grid h-full w-full place-items-center rounded-full bg-background text-center">
                  <div>
                    <p className="text-6xl font-extrabold text-white">{predicted}</p>
                    <p className="mt-2 text-sm text-success">{predicted >= 742 ? "+" : ""}
                      {predicted - 742} vs current
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Button className="mt-5 w-full">
              <TrendingUp className="h-5 w-5" /> Save scenario
            </Button>
          </CardContent>
        </AnimatedCard>
      </section>

      <AnimatedCard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-warning" /> Dynamic improvement suggestions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {suggestions.map((suggestion) => (
              <div key={suggestion} className="rounded-2xl border border-white/10 bg-white/6 p-4 text-sm leading-6 text-slate-200">
                {suggestion}
              </div>
            ))}
          </div>
        </CardContent>
      </AnimatedCard>
    </div>
  );
}
