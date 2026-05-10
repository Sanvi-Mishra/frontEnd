import { BarChart3, Brain, CreditCard, Home, Menu, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

const navItems = [
  { id: "landing", label: "Home", icon: Home },
  { id: "dashboard", label: "Dashboard", icon: CreditCard },
  { id: "simulator", label: "Simulator", icon: SlidersHorizontal },
  { id: "insights", label: "AI Insights", icon: Brain },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export function AppShell({ currentPage, setCurrentPage, children }) {
  const [open, setOpen] = useState(false);

  const Nav = ({ mobile = false }) => (
    <nav className="space-y-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = currentPage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              setCurrentPage(item.id);
              setOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={cn(
              "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition",
              active ? "bg-primary/18 text-white shadow-glow" : "text-slate-400 hover:bg-white/8 hover:text-white",
              mobile && "text-base"
            )}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background bg-mesh">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 border-r border-white/10 bg-background/74 p-5 backdrop-blur-xl lg:block">
        <button onClick={() => setCurrentPage("landing")} className="mb-8 flex items-center gap-3 text-left">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-glow">
            <Sparkles className="h-5 w-5 text-white" />
          </span>
          <span>
            <span className="block text-xl font-bold text-white">CredSense</span>
            <span className="text-xs text-slate-400">Student credit intelligence</span>
          </span>
        </button>
        <Nav />
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-white/6 p-4">
          <p className="text-sm font-semibold text-white">Sandbox mode</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">Mock data is ready for backend integration.</p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-background/72 backdrop-blur-xl lg:ml-72">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </Button>
            <span className="font-bold text-white">CredSense</span>
          </div>
          <div className="hidden lg:block">
            <p className="text-sm text-slate-400">Good morning, Anaya</p>
            <p className="font-semibold text-white">Your student credit cockpit is live</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-success/20 bg-success/10 px-3 py-1 text-xs font-semibold text-success sm:inline-flex">
              Score +38 this quarter
            </span>
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-blue-500 text-sm font-bold text-white">
              AS
            </div>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden">
          <div className="h-full w-[86%] max-w-sm border-r border-white/10 bg-background p-5">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent">
                  <Sparkles className="h-5 w-5 text-white" />
                </span>
                <span className="font-bold text-white">CredSense</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close navigation">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <Nav mobile />
          </div>
        </div>
      ) : null}

      <main className="lg:ml-72">{children}</main>
    </div>
  );
}
