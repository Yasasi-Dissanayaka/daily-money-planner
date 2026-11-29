"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import DashboardSidebar from "@/components/DashboardSidebar";

// Define interfaces for our data structure
interface Transaction {
  id: string;
  title: string;
  category: string;
  type: "income" | "expense";
  amount: number;
  date: string;
}

const CATEGORY_BUDGETS = [
  { name: "Food & Dining", limit: 30000, color: "bg-purple-600" },
  { name: "Bills & Utilities", limit: 20000, color: "bg-indigo-600" },
  { name: "Transport", limit: 15000, color: "bg-fuchsia-600" },
  { name: "Shopping", limit: 20000, color: "bg-violet-500" },
];

const WEEKLY_SPEND = [
  { day: "Mon", amount: 2400 },
  { day: "Tue", amount: 1800 },
  { day: "Wed", amount: 4200 },
  { day: "Thu", amount: 1500 },
  { day: "Fri", amount: 5100 },
  { day: "Sat", amount: 3600 },
  { day: "Sun", amount: 2100 },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  // Start with an empty transaction list until the user adds an entry.
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Quick-Add Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food & Dining");
  const [type, setType] = useState<"expense" | "income">("expense");
  const [amount, setAmount] = useState("");

  // Route Protection: Redirect to login if not authenticated
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        // Not logged in, send back to login page
        router.push("/");
      } else {
        // Logged in, save user info
        setUser(currentUser);
        setCheckingAuth(false);
      }
    });
    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  // Add Transaction Handler (adds to local state for now)
  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!title.trim() || isNaN(numericAmount) || numericAmount <= 0) return;

    const newTx: Transaction = {
      id: Date.now().toString(),
      title: title.trim(),
      category: type === "income" ? "Income" : category,
      type,
      amount: numericAmount,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    setTransactions([newTx, ...transactions]);
    // Reset form and close modal
    setTitle("");
    setAmount("");
    setIsModalOpen(false);
  };

  // Show loading state while checking auth
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3ff] text-purple-800 font-semibold">
        Loading your MoneyMate planner...
      </div>
    );
  }

  // Calculate totals for the dashboard widgets
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const remainingBalance = totalIncome - totalExpense;
  const savingsTarget = 50000; // Example goal
  const savingsPercent = Math.min(
    100,
    Math.max(0, Math.round((remainingBalance / savingsTarget) * 100))
  );
  const maxWeekly = Math.max(...WEEKLY_SPEND.map((d) => d.amount));

  return (
    <div className="min-h-screen bg-[#f5f3ff] text-gray-900 pb-12">
      {/* Top Navbar - Matches aesthetic */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-4 lg:pl-64">
          <div className="flex items-center gap-3">
            <BrandLogo size={56} className="rounded-full shadow-sm" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">MoneyMate</h1>
              <p className="text-xs text-gray-500">Daily Money Planner</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block text-sm text-gray-600 bg-purple-50 px-3.5 py-1.5 rounded-full font-medium">
              {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm font-semibold text-purple-700 hover:text-white border border-purple-200 hover:bg-purple-700 px-4 py-2 rounded-xl transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 flex items-start gap-6 lg:ml-64">
        <DashboardSidebar active="dashboard" />

        <main className="min-w-0 flex-1 pt-8 space-y-8">
        {/* Welcome & Quick Action */}
        <div id="overview" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Financial Overview
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Track your daily spending, budgets, and savings goals in one place.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-purple-200 transition self-start sm:self-auto"
          >
            + Add Transaction
          </button>
        </div>

        {/* Top Summary Grid */}
        <div id="summary" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Gradient Balance Card - Uses your brand colors */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#9333ea] text-white rounded-3xl p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-purple-200 text-sm font-medium">
                  Available Balance
                </span>
                <span className="bg-white/15 text-xs px-3 py-1 rounded-full">
                  November 2026
                </span>
              </div>
              <p className="text-4xl font-bold mt-3 tracking-tight">
                LKR {remainingBalance.toLocaleString()}
              </p>
            </div>

            <div className="mt-8 bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex justify-between text-xs text-purple-100 mb-2">
                <span>Monthly Budget Used</span>
                <span>
                  {totalIncome > 0
                    ? Math.round((totalExpense / totalIncome) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      100,
                      totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* 3 KPI Stat Cards - Clean white cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Total Income */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-purple-100/60 flex flex-col justify-between">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl font-bold">
                ↓
              </div>
              <div className="mt-6">
                <p className="text-sm text-gray-500 font-medium">Total Income</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  LKR {totalIncome.toLocaleString()}
                </p>
                <p className="text-xs text-emerald-600 mt-2 font-medium">
                  +12% from last month
                </p>
              </div>
            </div>

            {/* Total Expenses */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-purple-100/60 flex flex-col justify-between">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center text-xl font-bold">
                ↑
              </div>
              <div className="mt-6">
                <p className="text-sm text-gray-500 font-medium">
                  Total Expenses
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  LKR {totalExpense.toLocaleString()}
                </p>
                <p className="text-xs text-rose-600 mt-2 font-medium">
                  {transactions.filter((t) => t.type === "expense").length}{" "}
                  transactions
                </p>
              </div>
            </div>

            {/* Savings Goal */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-purple-100/60 flex flex-col justify-between">
              <div className="w-11 h-11 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl font-bold">
                🎯
              </div>
              <div className="mt-6">
                <p className="text-sm text-gray-500 font-medium">
                  Savings Goal
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {savingsPercent}%
                </p>
                <p className="text-xs text-purple-700 mt-2 font-medium">
                  Target: LKR {savingsTarget.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Category Budgets & Weekly Chart */}
        <div id="spending" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Category Budgets */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-7 shadow-sm border border-purple-100/60">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Category Budgets
              </h3>
              <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
                Monthly Limits
              </span>
            </div>

            <div className="space-y-5">
              {CATEGORY_BUDGETS.map((cat) => {
                const spent = transactions
                  .filter(
                    (t) => t.type === "expense" && t.category === cat.name
                  )
                  .reduce((sum, t) => sum + t.amount, 0);
                const pct = Math.min(100, Math.round((spent / cat.limit) * 100));

                return (
                  <div key={cat.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-semibold text-gray-700">
                        {cat.name}
                      </span>
                      <span className="text-gray-500">
                        LKR {spent.toLocaleString()} /{" "}
                        {cat.limit.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`${cat.color} h-full rounded-full transition-all duration-500`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 7-Day Daily Spending Chart */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-7 shadow-sm border border-purple-100/60 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Daily Spending Activity
              </h3>
              <span className="text-xs text-gray-500">Last 7 Days</span>
            </div>

            <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
              {WEEKLY_SPEND.map((item) => {
                const heightPct = Math.round((item.amount / maxWeekly) * 100);
                return (
                  <div
                    key={item.day}
                    className="flex flex-col items-center h-full justify-end group"
                  >
                    <span className="text-[11px] font-semibold text-purple-700 opacity-0 group-hover:opacity-100 transition mb-1">
                      {item.amount.toLocaleString()}
                    </span>
                    <div className="w-full max-w-[36px] bg-purple-100 rounded-xl h-32 flex items-end overflow-hidden">
                      <div
                        className="w-full bg-gradient-to-t from-purple-700 to-purple-500 rounded-xl transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-500 mt-2">
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div id="transactions" className="bg-white rounded-3xl p-7 shadow-sm border border-purple-100/60">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Recent Transactions
            </h3>
            <span className="text-xs text-gray-500">
              Showing {transactions.length} entries
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase text-gray-400">
                  <th className="py-3 font-semibold">Description</th>
                  <th className="py-3 font-semibold">Category</th>
                  <th className="py-3 font-semibold">Date</th>
                  <th className="py-3 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {transactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-purple-50/40 transition-colors"
                  >
                    <td className="py-4 font-semibold text-gray-800">
                      {tx.title}
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700">
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-4 text-gray-500">{tx.date}</td>
                    <td
                      className={`py-4 text-right font-bold ${
                        tx.type === "income"
                          ? "text-emerald-600"
                          : "text-gray-900"
                      }`}
                    >
                      {tx.type === "income" ? "+" : "-"} LKR{" "}
                      {tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      </div>

      {/* Add Transaction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-gray-900">
                New Transaction
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 text-xl font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="space-y-4">
              {/* Type Switcher (Expense/Income) */}
              <div className="grid grid-cols-2 gap-2 bg-purple-50 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setType("expense")}
                  className={`py-2 rounded-lg text-sm font-semibold transition ${
                    type === "expense"
                      ? "bg-purple-700 text-white shadow"
                      : "text-purple-700"
                  }`}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setType("income")}
                  className={`py-2 rounded-lg text-sm font-semibold transition ${
                    type === "income"
                      ? "bg-emerald-600 text-white shadow"
                      : "text-gray-600"
                  }`}
                >
                  Income
                </button>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Lunch, Internet Bill, Salary"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>

              {/* Category Input (Only show for expenses) */}
              {type === "expense" && (
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    <option>Food & Dining</option>
                    <option>Bills & Utilities</option>
                    <option>Transport</option>
                    <option>Shopping</option>
                  </select>
                </div>
              )}

              {/* Amount Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Amount (LKR)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="2500"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-purple-200 mt-2"
              >
                Save Transaction
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
