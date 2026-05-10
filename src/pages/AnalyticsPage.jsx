import { BadgeIndianRupee, CreditCard, Repeat2 } from "lucide-react";
import { AnimatedCard } from "../components/AnimatedCard";
import { CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { MonthlySpendingChart } from "../charts/MonthlySpendingChart";
import { SpendingPie } from "../charts/SpendingPie";
import { subscriptions, transactions } from "../data/mockData";

export function AnalyticsPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="glass rounded-2xl p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Transactions</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Transaction Analytics</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Student spending patterns, subscription load, and monthly trend intelligence from mock transaction data.</p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_.85fr]">
        <AnimatedCard>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" /> Recent transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="hide-scrollbar overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="px-4">Merchant</th>
                    <th className="px-4">Category</th>
                    <th className="px-4">Date</th>
                    <th className="px-4">Amount</th>
                    <th className="px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={`${transaction.merchant}-${transaction.date}`} className="bg-white/6">
                      <td className="rounded-l-2xl px-4 py-4 font-semibold text-white">{transaction.merchant}</td>
                      <td className="px-4 py-4 text-slate-300">{transaction.category}</td>
                      <td className="px-4 py-4 text-slate-400">{transaction.date}</td>
                      <td className="px-4 py-4 font-semibold text-white">₹{transaction.amount.toLocaleString("en-IN")}</td>
                      <td className="rounded-r-2xl px-4 py-4">
                        <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">{transaction.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </AnimatedCard>

        <AnimatedCard>
          <CardHeader>
            <CardTitle>Category-wise spending</CardTitle>
          </CardHeader>
          <CardContent>
            <SpendingPie />
          </CardContent>
        </AnimatedCard>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.4fr_.9fr]">
        <AnimatedCard>
          <CardHeader>
            <CardTitle>Monthly spending trends</CardTitle>
          </CardHeader>
          <CardContent>
            <MonthlySpendingChart />
          </CardContent>
        </AnimatedCard>

        <AnimatedCard>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Repeat2 className="h-5 w-5 text-accent" /> Subscription analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {subscriptions.map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.trend} renewal pattern</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white">₹{item.amount}</p>
                  <p className={item.risk === "Low" ? "text-xs text-success" : "text-xs text-warning"}>{item.risk} risk</p>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4">
              <div className="flex items-center gap-2 text-primary">
                <BadgeIndianRupee className="h-5 w-5" />
                <p className="font-bold">₹1,207 monthly recurring</p>
              </div>
              <p className="mt-2 text-sm text-slate-300">Subscription load is manageable but Canva Pro should be reviewed if unused.</p>
            </div>
          </CardContent>
        </AnimatedCard>
      </section>
    </div>
  );
}
