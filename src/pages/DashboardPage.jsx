import { AlertTriangle, CheckCircle2, Gauge, Landmark, TrendingUp, Wallet } from "lucide-react";
import { AnimatedCard } from "../components/AnimatedCard";
import { CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import { ExpensesBar } from "../charts/ExpensesBar";
import { SavingsLine } from "../charts/SavingsLine";
import { SpendingPie } from "../charts/SpendingPie";
import { healthMetrics, scoreSummary } from "../data/mockData";
import { useLoading } from "../hooks/useLoading";

function Meter({ score }) {
  const percent = Math.round((score / 900) * 100);
  return (
    <div className="relative mx-auto grid h-64 w-64 place-items-center rounded-full bg-[conic-gradient(#3B82F6_0_55%,#22C55E_55%_82%,rgba(255,255,255,.08)_82%_100%)] p-4">
      <div className="grid h-full w-full place-items-center rounded-full bg-background">
        <div className="text-center">
          <p className="text-sm font-semibold text-slate-400">Credit Score</p>
          <p className="mt-1 text-6xl font-extrabold text-white">{score}</p>
          <p className="mt-2 text-sm text-success">{percent}% readiness</p>
        </div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const loading = useLoading();

  if (loading) {
    return (
      <div className="space-y-5 p-4 sm:p-6 lg:p-8">
        <Skeleton className="h-36 w-full" />
        <div className="grid gap-5 lg:grid-cols-3">
          <Skeleton className="h-96" />
          <Skeleton className="h-96 lg:col-span-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="glass rounded-2xl p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Student credit health overview</h1>
            <p className="mt-3 max-w-2xl text-slate-300">A lender-ready snapshot of spending quality, payment discipline, savings behavior, and current risk level.</p>
          </div>
          <div className="rounded-2xl border border-success/20 bg-success/10 px-5 py-3">
            <p className="text-xs text-slate-300">Quarterly movement</p>
            <p className="text-2xl font-bold text-success">{scoreSummary.change}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.05fr_1.95fr]">
        <AnimatedCard>
          <CardHeader>
            <CardTitle>Credit Score Card</CardTitle>
          </CardHeader>
          <CardContent>
            <Meter score={scoreSummary.score} />
            <div className="mt-7 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/6 p-3">
                <p className="text-sm text-slate-400">Status</p>
                <p className="font-bold text-success">{scoreSummary.status}</p>
              </div>
              <div className="rounded-2xl bg-white/6 p-3">
                <p className="text-sm text-slate-400">Risk</p>
                <p className="font-bold text-white">{scoreSummary.risk}</p>
              </div>
              <div className="rounded-2xl bg-white/6 p-3">
                <p className="text-sm text-slate-400">Rank</p>
                <p className="font-bold text-white">{scoreSummary.percentile}</p>
              </div>
            </div>
          </CardContent>
        </AnimatedCard>

        <div className="grid gap-5 md:grid-cols-2">
          {healthMetrics.map((metric, index) => {
            const Icon = [TrendingUp, Wallet, CheckCircle2, Landmark][index];
            return (
            <AnimatedCard key={metric.label} delay={index * 0.05}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">{metric.label}</p>
                    <p className="mt-2 text-3xl font-bold text-white">{metric.value}%</p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/8" style={{ color: metric.color }}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-5 h-2 rounded-full bg-white/8">
                  <div className="h-2 rounded-full" style={{ width: `${metric.value}%`, backgroundColor: metric.color }} />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">{metric.detail}</p>
              </CardContent>
            </AnimatedCard>
          );
          })}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <AnimatedCard>
          <CardHeader>
            <CardTitle>Spending Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <SpendingPie />
          </CardContent>
        </AnimatedCard>
        <AnimatedCard className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Savings Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <SavingsLine />
          </CardContent>
        </AnimatedCard>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.6fr_.9fr]">
        <AnimatedCard>
          <CardHeader>
            <CardTitle>Expenses vs Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpensesBar />
          </CardContent>
        </AnimatedCard>
        <AnimatedCard>
          <CardHeader>
            <CardTitle>Risk Level Indicator</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-2xl border border-success/20 bg-success/10 p-5">
              <div className="flex items-center gap-3">
                <Gauge className="h-6 w-6 text-success" />
                <p className="text-xl font-bold text-white">Low Risk</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">Strong savings rhythm and bill payment reliability offset moderate discretionary spending.</p>
            </div>
            <div className="mt-4 rounded-2xl border border-warning/20 bg-warning/10 p-5">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-warning" />
                <p className="font-bold text-white">Watch area</p>
              </div>
              <p className="mt-2 text-sm text-slate-300">Food delivery spend is 18% above the recommended student budget.</p>
            </div>
          </CardContent>
        </AnimatedCard>
      </section>
    </div>
  );
}
