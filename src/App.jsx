import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Brain,
  Building2,
  ChevronRight,
  CheckCircle2,
  CreditCard,
  Fingerprint,
  Home,
  KeyRound,
  Landmark,
  Lock,
  Radar,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Smartphone,
  TrendingDown,
  TrendingUp,
  User,
  WalletCards,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const palette = {
  bg: "#050816",
  primary: "#7C3AED",
  blue: "#3B82F6",
  accent: "#8B5CF6",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  text: "#FFFFFF",
  muted: "#94A3B8",
};

const categories = [
  { name: "Swiggy", value: 6200, color: "#EF4444" },
  { name: "Netflix", value: 649, color: "#8B5CF6" },
  { name: "Metro", value: 2800, color: "#3B82F6" },
  { name: "Zomato", value: 4100, color: "#F59E0B" },
  { name: "College Fees", value: 9000, color: "#22C55E" },
];

const savingsTrend = [
  { month: "Nov", savings: 4200, score: 684 },
  { month: "Dec", savings: 5100, score: 696 },
  { month: "Jan", savings: 4700, score: 704 },
  { month: "Feb", savings: 6500, score: 718 },
  { month: "Mar", savings: 7200, score: 731 },
  { month: "Apr", savings: 7800, score: 742 },
];

const transactions = [
  { merchant: "Swiggy", category: "Food", amount: 560, date: "Today", icon: "S", tone: "from-rose-500 to-orange-400" },
  { merchant: "Netflix", category: "Subscription", amount: 649, date: "May 09", icon: "N", tone: "from-red-500 to-fuchsia-500" },
  { merchant: "Amazon", category: "Shopping", amount: 2199, date: "May 08", icon: "A", tone: "from-sky-500 to-blue-600" },
  { merchant: "Metro Recharge", category: "Travel", amount: 1000, date: "May 07", icon: "M", tone: "from-cyan-400 to-emerald-400" },
  { merchant: "Electricity Bill", category: "Utilities", amount: 1260, date: "May 06", icon: "E", tone: "from-amber-400 to-yellow-500" },
];

const healthCards = [
  { label: "Savings Consistency", value: "82%", detail: "5 of 6 months stable", icon: TrendingUp, color: palette.success },
  { label: "Bill Payment Reliability", value: "91%", detail: "Autopay active", icon: ShieldCheck, color: palette.blue },
  { label: "Monthly Spending", value: "Rs 24.8k", detail: "12% below peer avg", icon: WalletCards, color: palette.warning },
  { label: "Risk Level", value: "Low", detail: "Thin-file ready", icon: BadgeCheck, color: palette.accent },
];

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "analytics", label: "Analytics", icon: TrendingUp },
  { id: "simulator", label: "Simulator", icon: SlidersHorizontal },
  { id: "transactions", label: "Transactions", icon: CreditCard },
  { id: "profile", label: "Profile", icon: User },
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function GradientText({ children, className = "" }) {
  return <span className={cx("bg-gradient-to-r from-violet-300 via-white to-blue-300 bg-clip-text text-transparent", className)}>{children}</span>;
}

function Screen({ children, className = "" }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
      transition={{ duration: 0.34, ease: "easeOut" }}
      className={cx("min-h-full px-5 pb-28 pt-5", className)}
    >
      {children}
    </motion.main>
  );
}

function GlassCard({ children, className = "", onClick }) {
  return (
    <motion.div
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className={cx(
        "rounded-[28px] border border-white/10 bg-white/[0.06] shadow-[0_26px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

function LogoMark({ size = "h-16 w-16" }) {
  return (
    <div className={cx("relative grid place-items-center rounded-[24px] bg-gradient-to-br from-violet-600 to-blue-500 shadow-[0_0_55px_rgba(139,92,246,.75)]", size)}>
      <Sparkles className="h-7 w-7 text-white" />
      <div className="absolute inset-0 rounded-[24px] border border-white/25" />
    </div>
  );
}

function SplashScreen() {
  return (
    <Screen className="grid place-items-center overflow-hidden pb-5">
      <div className="absolute left-[-90px] top-[-80px] h-72 w-72 rounded-full bg-violet-600/40 blur-[90px]" />
      <div className="absolute bottom-[-90px] right-[-100px] h-80 w-80 rounded-full bg-blue-500/35 blur-[95px]" />
      <div className="relative flex flex-col items-center text-center">
        <motion.div animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 2.2 }}>
          <LogoMark size="h-24 w-24" />
        </motion.div>
        <h1 className="mt-7 text-4xl font-black tracking-tight text-white">CredSense</h1>
        <p className="mt-3 max-w-[260px] text-sm leading-6 text-slate-300">Alternative Credit Scoring for Students</p>
        <div className="mt-12 h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
            initial={{ x: "-90%" }}
            animate={{ x: "105%" }}
            transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </Screen>
  );
}

function OnboardingScreen({ onNext }) {
  return (
    <Screen className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <LogoMark size="h-12 w-12" />
          <button onClick={onNext} className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-300">
            Skip
          </button>
        </div>
        <div className="relative mt-12 h-[330px]">
          <div className="absolute inset-x-8 top-6 h-64 rounded-full bg-gradient-to-br from-violet-500/45 to-blue-500/25 blur-[55px]" />
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 4.6, ease: "easeInOut" }}
            className="absolute left-6 right-6 top-8 rounded-[36px] border border-white/10 bg-slate-950/70 p-5 shadow-[0_30px_90px_rgba(59,130,246,.25)] backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Credit DNA</p>
                <p className="mt-2 text-3xl font-black text-white">742</p>
              </div>
              <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">+65 possible</div>
            </div>
            <div className="mt-8 grid grid-cols-3 items-end gap-3">
              {[64, 88, 52, 76, 96, 70].map((height, index) => (
                <motion.div
                  key={height}
                  initial={{ height: 20 }}
                  animate={{ height }}
                  transition={{ delay: index * 0.08, duration: 0.7 }}
                  className="rounded-full bg-gradient-to-t from-violet-600 to-blue-400 shadow-[0_0_28px_rgba(124,58,237,.45)]"
                />
              ))}
            </div>
            <div className="mt-8 rounded-[24px] bg-white/[0.06] p-4">
              <div className="flex items-center gap-3">
                <Brain className="h-5 w-5 text-violet-300" />
                <p className="text-sm font-semibold text-white">AI sees disciplined savings momentum.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div>
        <h2 className="text-4xl font-black leading-tight text-white">Build Your <GradientText>Financial Future</GradientText></h2>
        <p className="mt-4 text-base leading-7 text-slate-400">
          CredSense transforms student savings, bills, and everyday spending into an alternative credit score lenders can trust.
        </p>
        <div className="mt-7 flex gap-2">
          <span className="h-2 w-8 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <button onClick={onNext} className="mt-8 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(124,58,237,.45)]">
          Get Started <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </Screen>
  );
}

function LoginScreen({ onLogin }) {
  return (
    <Screen>
      <div className="absolute right-[-80px] top-10 h-60 w-60 rounded-full bg-blue-500/35 blur-[80px]" />
      <div className="absolute bottom-20 left-[-90px] h-72 w-72 rounded-full bg-violet-600/35 blur-[90px]" />
      <div className="relative pt-10">
        <LogoMark size="h-16 w-16" />
        <h2 className="mt-9 text-4xl font-black leading-tight text-white">Welcome back to <GradientText>CredSense</GradientText></h2>
        <p className="mt-4 leading-7 text-slate-400">Sign in to your private student credit intelligence dashboard.</p>
        <div className="mt-10 space-y-4">
          <label className="block rounded-[24px] border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Email</span>
            <input className="mt-2 w-full bg-transparent text-base font-semibold text-white outline-none placeholder:text-slate-600" placeholder="anaya@college.edu" />
          </label>
          <label className="block rounded-[24px] border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Password</span>
            <input type="password" className="mt-2 w-full bg-transparent text-base font-semibold text-white outline-none placeholder:text-slate-600" placeholder="••••••••" />
          </label>
        </div>
        <button onClick={onLogin} className="mt-7 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(59,130,246,.38)]">
          Login Securely <Lock className="h-5 w-5" />
        </button>
          <button className="mt-4 flex h-[60px] w-full items-center justify-center gap-3 rounded-[24px] border border-white/10 bg-white/[0.06] py-4 font-bold text-white backdrop-blur-xl">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-sm font-black text-slate-950">G</span>
          Continue with Google
        </button>
        <p className="mt-7 text-center text-sm text-slate-500">Protected by bank-grade encryption and device biometrics.</p>
      </div>
    </Screen>
  );
}

function SecurityBadge({ label = "256-bit encrypted" }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-black text-emerald-200">
      <ShieldCheck className="h-3.5 w-3.5" />
      {label}
    </div>
  );
}

function FloatingField({ label, value, onChange, placeholder, type = "text", maxLength }) {
  return (
    <label className="group block rounded-[24px] border border-white/10 bg-white/[0.06] px-5 py-4 shadow-[0_18px_55px_rgba(0,0,0,.24)] backdrop-blur-2xl transition focus-within:border-violet-300/45 focus-within:bg-white/[0.085] focus-within:shadow-[0_0_45px_rgba(124,58,237,.22)]">
      <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 transition group-focus-within:text-violet-200">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type={type}
        inputMode={type === "tel" ? "numeric" : "text"}
        maxLength={maxLength}
        className="mt-2 w-full bg-transparent text-base font-bold text-white outline-none placeholder:text-slate-600"
        placeholder={placeholder}
      />
    </label>
  );
}

function PhoneLoginScreen({ onContinue }) {
  const [phone, setPhone] = useState("");

  return (
    <Screen>
      <div className="absolute right-[-80px] top-10 h-60 w-60 rounded-full bg-blue-500/35 blur-[80px]" />
      <div className="absolute bottom-20 left-[-90px] h-72 w-72 rounded-full bg-violet-600/35 blur-[90px]" />
      <div className="relative pt-10">
        <LogoMark size="h-16 w-16" />
        <div className="mt-7 flex flex-wrap gap-2">
          <SecurityBadge />
          <SecurityBadge label="RBI-grade consent" />
        </div>
        <h2 className="mt-7 text-4xl font-black leading-tight text-white">Verify Your <GradientText>Mobile Number</GradientText></h2>
        <p className="mt-4 leading-7 text-slate-400">We'll check if your number is linked to a bank account.</p>
        <GlassCard className="mt-10 p-4">
          <div className="flex items-end gap-3">
            <label className="w-[92px] rounded-[22px] border border-white/10 bg-white/[0.06] px-4 py-3">
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Code</span>
              <select className="mt-2 w-full bg-transparent text-lg font-black text-white outline-none" defaultValue="+91">
                <option>+91</option>
                <option>+1</option>
                <option>+44</option>
              </select>
            </label>
            <div className="flex-1">
              <FloatingField label="Phone number" value={phone} maxLength={10} onChange={(value) => setPhone(value.replace(/\D/g, ""))} placeholder="98765 43210" type="tel" />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-[22px] bg-white/[0.05] p-4">
            <Smartphone className="h-5 w-5 text-violet-300" />
            <p className="text-sm leading-6 text-slate-300">Secure OTP verification unlocks account discovery without exposing credentials.</p>
          </div>
        </GlassCard>
        <button onClick={() => onContinue(phone || "9876543210")} className="mt-7 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(59,130,246,.38)]">
          Continue Securely <ArrowRight className="h-5 w-5" />
        </button>
        <p className="mt-7 text-center text-sm text-slate-500">Protected by bank-grade encryption, device checks, and consent-led account discovery.</p>
      </div>
    </Screen>
  );
}

function OtpScreen({ phone, onVerify }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verifying, setVerifying] = useState(false);
  const [seconds, setSeconds] = useState(29);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const updateOtp = (index, value) => {
    const next = [...otp];
    next[index] = value.replace(/\D/g, "").slice(-1);
    setOtp(next);
  };

  const submit = () => {
    setVerifying(true);
    window.setTimeout(onVerify, 900);
  };

  return (
    <Screen>
      <div className="absolute left-[-70px] top-20 h-64 w-64 rounded-full bg-violet-600/30 blur-[85px]" />
      <div className="relative pt-10">
        <LogoMark size="h-16 w-16" />
        <div className="mt-7">
          <SecurityBadge label="Secure OTP channel" />
        </div>
        <h2 className="mt-7 text-4xl font-black leading-tight text-white">Enter Verification <GradientText>Code</GradientText></h2>
        <p className="mt-4 leading-7 text-slate-400">We sent a secure OTP to your mobile number ending {phone.slice(-4) || "3210"}.</p>
        <GlassCard className="mt-10 p-5">
          <div className="grid grid-cols-6 gap-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                aria-label={`OTP digit ${index + 1}`}
                value={digit}
                onChange={(event) => updateOtp(index, event.target.value)}
                maxLength={1}
                inputMode="numeric"
                className="h-14 rounded-[18px] border border-white/10 bg-white/[0.07] text-center text-xl font-black text-white outline-none transition focus:border-violet-300/60 focus:shadow-[0_0_35px_rgba(124,58,237,.28)]"
              />
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm font-bold text-slate-400">Resend in 00:{String(seconds).padStart(2, "0")}</p>
            <button className="text-sm font-black text-violet-200">Resend OTP</button>
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-[22px] bg-white/[0.05] p-4">
            <KeyRound className="h-5 w-5 text-blue-300" />
            <p className="text-sm leading-6 text-slate-300">OTP is used only to verify mobile-bank linkage for this demo session.</p>
          </div>
        </GlassCard>
        <button onClick={submit} className="mt-7 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(59,130,246,.38)]">
          {verifying ? (
            <>
              <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }} className="h-5 w-5 rounded-full border-2 border-white/25 border-t-white" />
              Verifying
            </>
          ) : (
            <>
              Verify OTP <ShieldCheck className="h-5 w-5" />
            </>
          )}
        </button>
      </div>
    </Screen>
  );
}

function BankScanScreen({ phone, onFound, onMissing }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (phone.endsWith("0000")) onMissing();
      else onFound();
    }, 2300);
    return () => window.clearTimeout(timer);
  }, [phone, onFound, onMissing]);

  return (
    <Screen className="grid place-items-center overflow-hidden pb-5">
      <div className="absolute inset-x-6 top-24 h-72 rounded-full bg-blue-500/20 blur-[80px]" />
      <div className="relative text-center">
        <div className="relative mx-auto grid h-64 w-64 place-items-center">
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full border border-violet-300/25"
              initial={{ inset: 92, opacity: 0.9 }}
              animate={{ inset: 8 + ring * 18, opacity: [0.85, 0.2, 0.85] }}
              transition={{ repeat: Infinity, duration: 2.1, delay: ring * 0.18, ease: "easeInOut" }}
            />
          ))}
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3.4, ease: "linear" }} className="absolute h-56 w-56 rounded-full border-t-2 border-violet-300/80" />
          <div className="relative grid h-28 w-28 place-items-center rounded-[36px] bg-gradient-to-br from-violet-600 to-blue-500 shadow-[0_0_65px_rgba(124,58,237,.65)]">
            <Radar className="h-12 w-12 text-white" />
          </div>
        </div>
        <h2 className="mt-8 text-3xl font-black text-white">Checking linked bank accounts...</h2>
        <p className="mx-auto mt-4 max-w-[300px] text-sm leading-6 text-slate-400">Scanning verified banking networks with encrypted mobile consent.</p>
        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-black text-slate-300">
          <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2 }} className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(34,197,94,.9)]" />
          NPCI bank-link detection active
        </div>
      </div>
    </Screen>
  );
}

function BankFoundScreen({ onContinue, onManual }) {
  const [selected, setSelected] = useState("hdfc");
  const accounts = [
    { id: "hdfc", bank: "HDFC Bank", number: "XXXXXX4821", color: "from-blue-500 to-violet-500" },
    { id: "axis", bank: "Axis Bank", number: "XXXXXX9134", color: "from-fuchsia-500 to-rose-500" },
  ];

  return (
    <Screen>
      <PageTitle eyebrow="Account Found" title="Select linked bank" />
      <p className="mt-3 text-sm leading-6 text-slate-400">We found secure bank links associated with your verified mobile number.</p>
      <div className="mt-5 flex gap-2">
        <SecurityBadge />
        <SecurityBadge label="Consent verified" />
      </div>
      <div className="mt-7 space-y-4">
        {accounts.map((account) => {
          const active = selected === account.id;
          return (
            <GlassCard key={account.id} onClick={() => setSelected(account.id)} className={cx("p-5 transition", active && "border-violet-300/45 shadow-[0_0_55px_rgba(124,58,237,.28)]")}>
              <div className="flex items-center gap-4">
                <div className={cx("grid h-14 w-14 place-items-center rounded-[22px] bg-gradient-to-br text-white shadow-[0_0_32px_rgba(59,130,246,.32)]", account.color)}>
                  <Landmark className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-black text-white">{account.bank}</p>
                  <p className="mt-1 text-sm font-bold text-slate-400">{account.number}</p>
                </div>
                <div className={cx("grid h-7 w-7 place-items-center rounded-full border", active ? "border-emerald-300 bg-emerald-400/20 text-emerald-200" : "border-white/15 text-transparent")}>
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
      <GlassCard className="mt-6 p-5">
        <div className="flex items-center gap-3">
          <Building2 className="h-5 w-5 text-violet-300" />
          <p className="font-black text-white">Mock profile fetch</p>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-400">Spending data, transaction history, and savings analytics will be generated instantly after account selection.</p>
      </GlassCard>
      <button onClick={onContinue} className="mt-7 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(59,130,246,.38)]">
        Continue Securely <Lock className="h-5 w-5" />
      </button>
      <button onClick={onManual} className="mt-4 w-full rounded-[22px] border border-white/10 bg-white/[0.05] py-4 text-sm font-black text-slate-300">
        Use manual bank details
      </button>
    </Screen>
  );
}

function NoAccountScreen({ onManual }) {
  return (
    <Screen className="flex flex-col justify-center">
      <div className="text-center">
        <div className="relative mx-auto grid h-56 w-56 place-items-center">
          <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-[55px]" />
          <div className="relative grid h-36 w-36 place-items-center rounded-[44px] border border-white/10 bg-white/[0.06] backdrop-blur-2xl">
            <Landmark className="h-16 w-16 text-slate-500" />
          </div>
        </div>
        <h2 className="mt-6 text-3xl font-black text-white">No linked bank account found.</h2>
        <p className="mx-auto mt-4 max-w-[310px] text-sm leading-6 text-slate-400">You can securely add your bank details manually.</p>
        <button onClick={onManual} className="mt-8 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(59,130,246,.38)]">
          Add Bank Details <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </Screen>
  );
}

function ManualBankScreen({ onSubmit }) {
  const [form, setForm] = useState({ bank: "", branch: "", account: "", ifsc: "", pan: "" });
  const update = (key) => (value) => setForm((current) => ({ ...current, [key]: value }));
  const valid = form.bank && form.branch && form.account.length >= 8 && form.ifsc.length >= 6 && form.pan.length >= 6;

  return (
    <Screen>
      <PageTitle eyebrow="Manual Link" title="Bank details" />
      <p className="mt-3 text-sm leading-6 text-slate-400">Add your account securely to generate a mock financial profile.</p>
      <div className="mt-5 flex gap-2">
        <SecurityBadge />
        <SecurityBadge label="Masked after submit" />
      </div>
      <GlassCard className="mt-7 p-4">
        <div className="space-y-4">
          <FloatingField label="Bank Name" value={form.bank} onChange={update("bank")} placeholder="HDFC Bank" />
          <FloatingField label="Branch Name" value={form.branch} onChange={update("branch")} placeholder="Indiranagar" />
          <FloatingField label="Account Number" value={form.account} onChange={(value) => update("account")(value.replace(/\D/g, ""))} placeholder="123456789012" type="tel" />
          <FloatingField label="IFSC Code" value={form.ifsc} onChange={(value) => update("ifsc")(value.toUpperCase())} placeholder="HDFC0001234" />
          <FloatingField label="PAN Card Number" value={form.pan} onChange={(value) => update("pan")(value.toUpperCase())} placeholder="ABCDE1234F" />
        </div>
      </GlassCard>
      <div className="mt-5 rounded-[22px] border border-white/10 bg-white/[0.05] p-4">
        <p className={cx("text-sm font-bold", valid ? "text-emerald-300" : "text-amber-300")}>
          {valid ? "Validation complete. Ready to generate mock profile." : "Complete all fields to link account securely."}
        </p>
      </div>
      <button onClick={onSubmit} className="mt-7 flex h-16 w-full items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-600 to-blue-500 text-base font-black text-white shadow-[0_20px_65px_rgba(59,130,246,.38)]">
        Link Account Securely <Lock className="h-5 w-5" />
      </button>
    </Screen>
  );
}

function Gauge({ score = 742 }) {
  const percent = score / 900;
  return (
    <div className="relative mx-auto grid h-60 w-60 place-items-center">
      <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-[35px]" />
      <motion.div
        initial={{ background: "conic-gradient(from 220deg, #7C3AED 0deg, rgba(255,255,255,.08) 0deg)" }}
        animate={{ background: `conic-gradient(from 220deg, #7C3AED 0deg, #3B82F6 ${percent * 285}deg, rgba(255,255,255,.08) ${percent * 285}deg 360deg)` }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative grid h-56 w-56 place-items-center rounded-full p-4 shadow-[0_0_70px_rgba(124,58,237,.35)]"
      >
        <div className="grid h-full w-full place-items-center rounded-full border border-white/10 bg-[#080B1B] text-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Score</p>
            <p className="mt-1 text-6xl font-black text-white">{score}</p>
            <p className="mt-1 text-sm font-bold text-slate-400">/ 900</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function HomeScreen({ setScreen }) {
  return (
    <Screen>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Good morning,</p>
          <h1 className="text-2xl font-black text-white">Anaya Sharma</h1>
        </div>
        <button className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06]">
          <Bell className="h-5 w-5 text-white" />
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_16px_rgba(239,68,68,.9)]" />
        </button>
      </div>

      <GlassCard className="mt-6 overflow-hidden p-5">
        <div className="absolute right-[-30px] top-[-40px] h-32 w-32 rounded-full bg-blue-500/30 blur-[50px]" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-400">CredSense Index</p>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-black text-emerald-300">Financially Responsible</span>
          </div>
          <Gauge />
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Spending", "Rs 24.8k", TrendingDown],
              ["Savings", "Rs 7.8k", TrendingUp],
              ["Health", "88%", Zap],
            ].map(([label, value, Icon]) => (
              <div key={label} className="rounded-[22px] bg-white/[0.06] p-3 text-center">
                <Icon className="mx-auto h-4 w-4 text-violet-300" />
                <p className="mt-2 text-xs text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-black text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {healthCards.map((item, index) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.label} className="p-4">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.07]" style={{ color: item.color }}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-lg font-black text-white">{item.value}</span>
              </div>
              <p className="mt-4 text-sm font-bold leading-5 text-white">{item.label}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{item.detail}</p>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard onClick={() => setScreen("insights")} className="mt-6 p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-[0_0_35px_rgba(124,58,237,.55)]">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-black text-white">AI Insights</p>
              <p className="mt-1 text-xs text-slate-400">4 new credit signals detected</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </div>
      </GlassCard>
    </Screen>
  );
}

function AnalyticsScreen() {
  return (
    <Screen>
      <PageTitle eyebrow="Analytics" title="Expense intelligence" />
      <GlassCard className="mt-6 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Monthly split</p>
            <p className="mt-1 text-2xl font-black text-white">Rs 22,749</p>
          </div>
          <span className="rounded-full bg-blue-400/15 px-3 py-1 text-xs font-black text-blue-200">Student data</span>
        </div>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categories} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={5}>
                {categories.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0A1024", border: "1px solid rgba(255,255,255,.1)", borderRadius: 18, color: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3">
          {categories.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ background: item.color, boxShadow: `0 0 18px ${item.color}` }} />
                <span className="font-semibold text-slate-300">{item.name}</span>
              </div>
              <span className="font-black text-white">Rs {item.value.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <p className="text-lg font-black text-white">Monthly savings line</p>
        <div className="mt-4 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={savingsTrend}>
              <defs>
                <linearGradient id="saveGlow" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0A1024", border: "1px solid rgba(255,255,255,.1)", borderRadius: 18, color: "#fff" }} />
              <Area type="monotone" dataKey="savings" stroke="#3B82F6" strokeWidth={3} fill="url(#saveGlow)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          ["Food volatility", "High", palette.danger],
          ["Recurring load", "Low", palette.success],
          ["Savings rate", "31%", palette.blue],
          ["Fees paid", "On time", palette.accent],
        ].map(([label, value, color]) => (
          <GlassCard key={label} className="p-4">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-black text-white">{value}</p>
            <div className="mt-4 h-1.5 rounded-full bg-white/10">
              <div className="h-full w-3/4 rounded-full" style={{ background: color, boxShadow: `0 0 18px ${color}` }} />
            </div>
          </GlassCard>
        ))}
      </div>
    </Screen>
  );
}

function SimulatorScreen() {
  const [savings, setSavings] = useState(7800);
  const [food, setFood] = useState(6200);
  const [entertainment, setEntertainment] = useState(3500);
  const [bills, setBills] = useState(91);

  const predicted = useMemo(() => {
    const score = 742 + (savings - 7800) / 140 + (6200 - food) / 105 + (3500 - entertainment) / 90 + (bills - 91) * 1.65;
    return Math.max(590, Math.min(865, Math.round(score)));
  }, [savings, food, entertainment, bills]);
  const delta = predicted - 742;

  return (
    <Screen>
      <PageTitle eyebrow="Simulator" title="Predict your next score" />
      <GlassCard className="mt-6 p-5">
        <div className="flex items-center justify-between rounded-[24px] bg-white/[0.06] p-4">
          <div>
            <p className="text-xs text-slate-500">Current Score</p>
            <p className="text-3xl font-black text-white">742</p>
          </div>
          <ArrowRight className="h-6 w-6 text-violet-300" />
          <div className="text-right">
            <p className="text-xs text-slate-500">Predicted Score</p>
            <motion.p key={predicted} initial={{ scale: 0.85 }} animate={{ scale: 1 }} className="text-3xl font-black text-emerald-300">
              {predicted}
            </motion.p>
          </div>
        </div>
        <div className="mt-5 rounded-[24px] border border-violet-400/20 bg-violet-500/10 p-4">
          <div className="flex items-center gap-3">
            <Brain className="h-5 w-5 text-violet-300" />
            <p className="font-black text-white">AI prediction</p>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Your score can {delta >= 0 ? "improve" : "drop"} by <span className="font-black text-white">{Math.abs(delta || 65)} points</span> with this behavior mix.
          </p>
        </div>
      </GlassCard>

      <div className="mt-5 space-y-4">
        <Slider label="Savings" value={savings} min={1000} max={18000} step={250} prefix="Rs " onChange={setSavings} />
        <Slider label="Food delivery spending" value={food} min={1000} max={14000} step={250} prefix="Rs " onChange={setFood} inverse />
        <Slider label="Entertainment spending" value={entertainment} min={500} max={10000} step={250} prefix="Rs " onChange={setEntertainment} inverse />
        <Slider label="Bill payment consistency" value={bills} min={50} max={100} step={1} suffix="%" onChange={setBills} />
      </div>
    </Screen>
  );
}

function Slider({ label, value, min, max, step, prefix = "", suffix = "", onChange, inverse = false }) {
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <p className="font-bold text-white">{label}</p>
        <span className="rounded-full bg-white/[0.07] px-3 py-1 text-sm font-black text-blue-100">
          {prefix}{value.toLocaleString("en-IN")}{suffix}
        </span>
      </div>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className={cx("premium-slider mt-5 w-full", inverse && "inverse")}
        style={{ "--fill": `${percent}%` }}
      />
    </GlassCard>
  );
}

function InsightsScreen() {
  const cards = [
    ["Strengths", "Savings rhythm is improving across the last 90 days.", palette.success, TrendingUp],
    ["Weaknesses", "Food delivery creates avoidable spending spikes.", palette.warning, TrendingDown],
    ["Recommendations", "Shift Rs 1,500 monthly into an automated reserve.", palette.blue, Sparkles],
    ["Risk Analysis", "Risk remains low if bill consistency stays above 90%.", palette.danger, ShieldCheck],
  ];
  return (
    <Screen>
      <PageTitle eyebrow="AI Insights" title="Personal credit coach" />
      <div className="mt-6 space-y-4">
        {cards.map(([title, copy, color, Icon], index) => (
          <GlassCard key={title} className="relative overflow-hidden p-5">
            <div className="absolute right-[-30px] top-[-40px] h-32 w-32 rounded-full blur-[55px]" style={{ background: `${color}55` }} />
            <div className="relative flex gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.07]" style={{ color }}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xl font-black text-white">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{copy}</p>
                <div className="mt-4 h-1.5 rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${72 + index * 6}%` }}
                    transition={{ duration: 0.8, delay: index * 0.08 }}
                    className="h-full rounded-full"
                    style={{ background: color, boxShadow: `0 0 22px ${color}` }}
                  />
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Screen>
  );
}

function TransactionsScreen() {
  return (
    <Screen>
      <PageTitle eyebrow="Transactions" title="Money movement" />
      <div className="mt-6 flex h-14 items-center gap-3 rounded-[22px] border border-white/10 bg-white/[0.06] px-4 backdrop-blur-2xl">
        <Search className="h-5 w-5 text-slate-500" />
        <input className="w-full bg-transparent text-sm font-semibold text-white outline-none placeholder:text-slate-500" placeholder="Search transactions" />
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {["All", "Food", "Bills", "Travel", "Subscriptions"].map((chip, index) => (
          <button key={chip} className={cx("shrink-0 rounded-full border px-4 py-2 text-sm font-bold", index === 0 ? "border-violet-400/40 bg-violet-500/20 text-white" : "border-white/10 bg-white/[0.05] text-slate-400")}>
            {chip}
          </button>
        ))}
      </div>
      <div className="mt-5 space-y-3">
        {transactions.map((item) => (
          <GlassCard key={item.merchant} className="p-4">
            <div className="flex items-center gap-4">
              <div className={cx("grid h-[52px] w-[52px] place-items-center rounded-[20px] bg-gradient-to-br text-lg font-black text-white shadow-[0_0_28px_rgba(124,58,237,.24)]", item.tone)}>
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-black text-white">{item.merchant}</p>
                <p className="mt-1 text-xs text-slate-500">{item.category} • {item.date}</p>
              </div>
              <div className="text-right">
                <p className="font-black text-white">-Rs {item.amount.toLocaleString("en-IN")}</p>
                <p className="mt-1 text-xs font-bold text-emerald-300">Settled</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Screen>
  );
}

function ProfileScreen() {
  return (
    <Screen>
      <PageTitle eyebrow="Profile" title="Student identity" />
      <GlassCard className="mt-6 overflow-hidden p-5">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-violet-600/45 to-blue-500/35" />
        <div className="relative pt-10 text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-[32px] border border-white/20 bg-gradient-to-br from-violet-500 to-blue-500 text-3xl font-black text-white shadow-[0_0_55px_rgba(124,58,237,.55)]">
            AS
          </div>
          <h2 className="mt-4 text-2xl font-black text-white">Anaya Sharma</h2>
          <p className="mt-1 text-sm text-slate-400">B.Tech Student • Bengaluru</p>
          <button className="mt-5 rounded-full bg-white px-5 py-2 text-sm font-black text-slate-950">Edit profile</button>
        </div>
      </GlassCard>
      <GlassCard className="mt-5 p-5">
        <p className="font-black text-white">Credit score history</p>
        <div className="mt-4 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={savingsTrend}>
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0A1024", border: "1px solid rgba(255,255,255,.1)", borderRadius: 18, color: "#fff" }} />
              <Line type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={4} dot={{ r: 4, fill: "#fff", stroke: "#8B5CF6", strokeWidth: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
      <div className="mt-5 space-y-3">
        {[
          ["Security settings", Fingerprint],
          ["Connected accounts", WalletCards],
          ["Privacy controls", Lock],
          ["Credit report exports", CreditCard],
        ].map(([label, Icon]) => (
          <GlassCard key={label} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-violet-300" />
                <p className="font-bold text-white">{label}</p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-600" />
            </div>
          </GlassCard>
        ))}
      </div>
    </Screen>
  );
}

function PageTitle({ eyebrow, title }) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.28em] text-violet-300">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-white">{title}</h1>
    </div>
  );
}

function BottomTabs({ screen, setScreen }) {
  return (
    <div className="absolute inset-x-4 bottom-4 z-30 rounded-[28px] border border-white/10 bg-[#080B1B]/85 p-2 shadow-[0_22px_70px_rgba(0,0,0,.5)] backdrop-blur-2xl">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = screen === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setScreen(tab.id)}
              className={cx("relative flex h-14 flex-col items-center justify-center gap-1 rounded-[22px] text-[10px] font-bold transition", active ? "text-white" : "text-slate-500")}
            >
              {active ? <motion.span layoutId="activeTab" className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-violet-600 to-blue-500 shadow-[0_0_32px_rgba(124,58,237,.45)]" /> : null}
              <Icon className="relative h-5 w-5" />
              <span className="relative leading-none">{tab.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PhoneShell() {
  const [screen, setScreen] = useState("splash");
  const [phone, setPhone] = useState("");

  const goLogin = () => setScreen("login");
  const goHome = () => setScreen("home");
  const isMain = ["home", "analytics", "simulator", "transactions", "profile", "insights"].includes(screen);
  const startOtp = (value) => {
    setPhone(value);
    setScreen("otp");
  };

  return (
    <div className="app-phone relative mx-auto h-[844px] w-full max-w-[410px] overflow-hidden rounded-[44px] border border-white/15 bg-[#050816] shadow-[0_35px_120px_rgba(0,0,0,.65)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(124,58,237,.34),transparent_34%),radial-gradient(circle_at_90%_15%,rgba(59,130,246,.25),transparent_32%),radial-gradient(circle_at_55%_100%,rgba(34,197,94,.12),transparent_28%)]" />
      <div className="pointer-events-none absolute left-1/2 top-2 z-40 h-7 w-36 -translate-x-1/2 rounded-full bg-black/70" />
      <div className="relative h-full overflow-y-auto hide-scrollbar">
        <AnimatePresence mode="wait">
          {screen === "splash" && <SplashScreen key="splash" />}
          {screen === "onboarding" && <OnboardingScreen key="onboarding" onNext={goLogin} />}
          {screen === "login" && <PhoneLoginScreen key="login" onContinue={startOtp} />}
          {screen === "otp" && <OtpScreen key="otp" phone={phone} onVerify={() => setScreen("bankScan")} />}
          {screen === "bankScan" && <BankScanScreen key="bankScan" phone={phone} onFound={() => setScreen("bankFound")} onMissing={() => setScreen("noBank")} />}
          {screen === "bankFound" && <BankFoundScreen key="bankFound" onContinue={goHome} onManual={() => setScreen("manualBank")} />}
          {screen === "noBank" && <NoAccountScreen key="noBank" onManual={() => setScreen("manualBank")} />}
          {screen === "manualBank" && <ManualBankScreen key="manualBank" onSubmit={goHome} />}
          {screen === "home" && <HomeScreen key="home" setScreen={setScreen} />}
          {screen === "analytics" && <AnalyticsScreen key="analytics" />}
          {screen === "simulator" && <SimulatorScreen key="simulator" />}
          {screen === "insights" && <InsightsScreen key="insights" />}
          {screen === "transactions" && <TransactionsScreen key="transactions" />}
          {screen === "profile" && <ProfileScreen key="profile" />}
        </AnimatePresence>
      </div>
      {isMain ? <BottomTabs screen={screen} setScreen={setScreen} /> : null}
      {screen === "splash" ? (
        <button onClick={() => setScreen("onboarding")} className="absolute bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur-xl">
          Enter demo
        </button>
      ) : null}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#02040D] px-4 py-6 text-white sm:py-10">
      <div className="pointer-events-none fixed left-[-18%] top-[-20%] h-[520px] w-[520px] rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="pointer-events-none fixed right-[-18%] top-[20%] h-[540px] w-[540px] rounded-full bg-blue-500/20 blur-[120px]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-48px)] max-w-6xl items-center justify-center gap-12">
        <div className="hidden max-w-md lg:block">
          <LogoMark size="h-16 w-16" />
          <p className="mt-8 text-sm font-black uppercase tracking-[0.32em] text-violet-300">CredSense</p>
          <h1 className="mt-4 text-6xl font-black leading-[1.02] text-white">
            Premium fintech credit UI for students.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Dark-mode glassmorphism, glowing gradients, live score simulation, AI insights, analytics, transaction intelligence, and polished mobile navigation.
          </p>
        </div>
        <PhoneShell />
      </div>
    </div>
  );
}
