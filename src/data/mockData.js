export const scoreSummary = {
  score: 742,
  status: "Healthy",
  risk: "Low Risk",
  percentile: "Top 18%",
  change: "+38 pts",
};

export const featureCards = [
  {
    title: "Student-first scoring",
    copy: "Uses savings rhythm, subscriptions, bill reliability, and education payments to model credit readiness.",
    stat: "42%",
  },
  {
    title: "Alternative signals",
    copy: "Designed for thin-file students who lack traditional credit history but show responsible money behavior.",
    stat: "12 data types",
  },
  {
    title: "Actionable improvement",
    copy: "Every score comes with practical recommendations students can act on this month.",
    stat: "+35 pts",
  },
];

export const stats = [
  { label: "Mock accounts scored", value: "18.4K" },
  { label: "Average visibility gain", value: "64%" },
  { label: "Score factors analyzed", value: "27" },
  { label: "Insights generated", value: "92K" },
];

export const healthMetrics = [
  { label: "Savings consistency", value: 82, color: "#22C55E", detail: "Stable deposits across 5 of 6 months" },
  { label: "Spending control", value: 68, color: "#F59E0B", detail: "Food delivery is above peer median" },
  { label: "Bill reliability", value: 91, color: "#3B82F6", detail: "Only one late payment in 180 days" },
  { label: "Debt exposure", value: 74, color: "#8B5CF6", detail: "Low short-term liability footprint" },
];

export const spendingCategories = [
  { name: "Food Delivery", value: 6200, color: "#EF4444" },
  { name: "Transport", value: 2800, color: "#3B82F6" },
  { name: "Education", value: 9000, color: "#22C55E" },
  { name: "Entertainment", value: 3500, color: "#8B5CF6" },
  { name: "Utilities", value: 2100, color: "#F59E0B" },
];

export const savingsTrend = [
  { month: "Nov", savings: 4200, score: 684 },
  { month: "Dec", savings: 5100, score: 696 },
  { month: "Jan", savings: 4700, score: 704 },
  { month: "Feb", savings: 6500, score: 718 },
  { month: "Mar", savings: 7200, score: 731 },
  { month: "Apr", savings: 7800, score: 742 },
];

export const expensesVsSavings = [
  { month: "Nov", expenses: 18200, savings: 4200 },
  { month: "Dec", expenses: 16900, savings: 5100 },
  { month: "Jan", expenses: 19200, savings: 4700 },
  { month: "Feb", expenses: 15100, savings: 6500 },
  { month: "Mar", expenses: 14800, savings: 7200 },
  { month: "Apr", expenses: 14300, savings: 7800 },
];

export const transactions = [
  { merchant: "College Fees", category: "Education", amount: 18500, date: "May 02", status: "Paid" },
  { merchant: "Swiggy", category: "Food Delivery", amount: 560, date: "May 03", status: "Settled" },
  { merchant: "Metro Recharge", category: "Transport", amount: 1000, date: "May 04", status: "Settled" },
  { merchant: "Netflix", category: "Subscription", amount: 649, date: "May 05", status: "Auto-paid" },
  { merchant: "Zomato", category: "Food Delivery", amount: 420, date: "May 06", status: "Settled" },
  { merchant: "Bookstore", category: "Education", amount: 1350, date: "May 07", status: "Settled" },
  { merchant: "Mobile Bill", category: "Utilities", amount: 799, date: "May 08", status: "Paid" },
];

export const monthlySpending = [
  { month: "Nov", food: 5400, transport: 2100, subscriptions: 899, education: 6200 },
  { month: "Dec", food: 4800, transport: 2400, subscriptions: 899, education: 4800 },
  { month: "Jan", food: 6900, transport: 2600, subscriptions: 1298, education: 7100 },
  { month: "Feb", food: 5200, transport: 2200, subscriptions: 899, education: 3600 },
  { month: "Mar", food: 4600, transport: 2500, subscriptions: 899, education: 4100 },
  { month: "Apr", food: 4300, transport: 2300, subscriptions: 649, education: 3500 },
];

export const subscriptions = [
  { name: "Netflix", amount: 649, trend: "Stable", risk: "Medium" },
  { name: "Spotify Student", amount: 59, trend: "Stable", risk: "Low" },
  { name: "Canva Pro", amount: 499, trend: "New", risk: "Medium" },
];

export const insights = [
  {
    type: "Strength",
    title: "Savings momentum is improving",
    copy: "Your savings consistency positively impacts your score and signals predictable cash discipline.",
    tone: "success",
  },
  {
    type: "Weakness",
    title: "Food delivery spikes are visible",
    copy: "High-frequency orders create avoidable volatility in discretionary spending.",
    tone: "warning",
  },
  {
    type: "Recommendation",
    title: "Set a weekly entertainment cap",
    copy: "Reducing entertainment expenses by 20% may improve your score by 35 points.",
    tone: "primary",
  },
  {
    type: "Risk",
    title: "Payment reliability needs protection",
    copy: "Frequent late payments reduce financial reliability, so auto-pay should remain enabled.",
    tone: "danger",
  },
];
