import { ArrowRight, BadgeCheck, LineChart, ShieldCheck, WalletCards } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedCard } from "../components/AnimatedCard";
import { Button } from "../components/ui/button";
import { CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { SectionTitle } from "../components/SectionTitle";
import { featureCards, stats } from "../data/mockData";

const icons = [ShieldCheck, LineChart, WalletCards];

export function LandingPage({ onGenerate }) {
  return (
    <div>
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-blue-200">
              <BadgeCheck className="h-4 w-4" />
              Fintech scoring built for students
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl xl:text-7xl">
              Alternative Credit Scoring for Students
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              CredSense turns everyday student financial behavior into a trustworthy credit-readiness profile, helping lenders understand thin-file students beyond traditional bureau data.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button onClick={onGenerate} className="h-12 px-6">
                Generate My Score <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="secondary" className="h-12 px-6" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
                Explore platform
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass rounded-2xl p-5 shadow-violet"
          >
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">CredSense Score</span>
                <span className="rounded-full bg-success/12 px-3 py-1 text-xs font-semibold text-success">Low Risk</span>
              </div>
              <div className="mt-8 grid place-items-center">
                <div className="relative grid h-64 w-64 place-items-center rounded-full bg-[conic-gradient(#22C55E_0_74%,rgba(255,255,255,.08)_74%_100%)] p-4">
                  <div className="grid h-full w-full place-items-center rounded-full bg-background">
                    <div className="text-center">
                      <p className="text-6xl font-extrabold text-white">742</p>
                      <p className="mt-2 text-sm text-slate-400">Predicted readiness</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {["Savings", "Payments", "Spend"].map((item, index) => (
                  <div key={item} className="rounded-2xl bg-white/6 p-3 text-center">
                    <p className="text-lg font-bold text-white">{[82, 91, 68][index]}%</p>
                    <p className="mt-1 text-xs text-slate-400">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why CredSense"
          title="A modern risk layer for student finance"
          copy="Premium scoring surfaces, transparent factors, and lender-ready signals wrapped in a product experience students can understand."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = icons[index];
            return (
              <AnimatedCard key={feature.title} delay={index * 0.08}>
                <CardHeader>
                  <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/8 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="min-h-24 text-sm leading-6 text-slate-300">{feature.copy}</p>
                  <p className="mt-5 text-2xl font-bold text-white">{feature.stat}</p>
                </CardContent>
              </AnimatedCard>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => (
            <AnimatedCard key={item.label} delay={index * 0.05}>
              <CardContent className="p-6">
                <p className="text-3xl font-extrabold text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-400">{item.label}</p>
              </CardContent>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
        CredSense mock fintech interface for hackathon demos. Built for backend handoff.
      </footer>
    </div>
  );
}
