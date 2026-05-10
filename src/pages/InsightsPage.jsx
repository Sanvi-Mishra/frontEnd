import { Brain, ShieldAlert, Sparkles } from "lucide-react";
import { AnimatedCard } from "../components/AnimatedCard";
import { CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { insights } from "../data/mockData";

const toneClasses = {
  success: "border-success/25 bg-success/10 text-success",
  warning: "border-warning/25 bg-warning/10 text-warning",
  primary: "border-primary/25 bg-primary/10 text-primary",
  danger: "border-danger/25 bg-danger/10 text-danger",
};

export function InsightsPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="glass rounded-2xl p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">AI Insights</p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Personalized financial intelligence</h1>
            <p className="mt-3 max-w-2xl text-slate-300">A polished insight layer that translates raw transactions into strengths, weaknesses, recommendations, and risk signals.</p>
          </div>
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-glow">
            <Brain className="h-8 w-8 text-white" />
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {insights.map((insight, index) => (
          <AnimatedCard key={insight.title} delay={index * 0.06}>
            <CardHeader>
              <div className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${toneClasses[insight.tone]}`}>
                <Sparkles className="h-3.5 w-3.5" />
                {insight.type}
              </div>
              <CardTitle>{insight.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-slate-300">{insight.copy}</p>
            </CardContent>
          </AnimatedCard>
        ))}
      </section>

      <AnimatedCard>
        <CardContent className="grid gap-5 p-6 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-2xl border border-danger/20 bg-danger/10 p-5">
            <div className="flex items-center gap-3">
              <ShieldAlert className="h-6 w-6 text-danger" />
              <p className="text-xl font-bold text-white">Risk assessment</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">Current default risk is low, with one sensitivity: inconsistent discretionary spend during exam months.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {["Auto-pay enabled", "Budget cap suggested", "Lender export ready"].map((item) => (
              <div key={item} className="rounded-2xl bg-white/6 p-4 text-sm font-semibold text-white">
                {item}
                <p className="mt-2 text-xs font-normal text-slate-400">Active recommendation</p>
              </div>
            ))}
          </div>
        </CardContent>
      </AnimatedCard>
    </div>
  );
}
