"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import DashboardSidebar from "@/components/DashboardSidebar";

const WEEKLY_SPEND = [
  { day: "Mon", amount: 2400 },
  { day: "Tue", amount: 1800 },
  { day: "Wed", amount: 4200 },
  { day: "Thu", amount: 1500 },
  { day: "Fri", amount: 5100 },
  { day: "Sat", amount: 3600 },
  { day: "Sun", amount: 2100 },
];

const CATEGORY_SPEND = [
  { name: "Food & Dining", amount: 14500, color: "bg-purple-600" },
  { name: "Bills & Utilities", amount: 8200, color: "bg-indigo-500" },
  { name: "Transport", amount: 6500, color: "bg-fuchsia-500" },
  { name: "Shopping", amount: 4200, color: "bg-violet-400" },
];

const MONTHLY_TREND = [
  { month: "Jun", amount: 42000 },
  { month: "Jul", amount: 51000 },
  { month: "Aug", amount: 47000 },
  { month: "Sep", amount: 62000 },
  { month: "Oct", amount: 58000 },
  { month: "Nov", amount: 38500 },
];

export default function ChartsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/");
      } else {
        setUser(currentUser);
        setCheckingAuth(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3ff] text-purple-800 font-semibold">
        Loading your MoneyMate charts...
      </div>
    );
  }

  const maxWeekly = Math.max(...WEEKLY_SPEND.map((item) => item.amount));
  const maxMonthly = Math.max(...MONTHLY_TREND.map((item) => item.amount));
  const totalWeekly = WEEKLY_SPEND.reduce((sum, item) => sum + item.amount, 0);
  const highestDay = WEEKLY_SPEND.reduce((highest, item) =>
    item.amount > highest.amount ? item : highest
  );
  const totalCategorySpend = CATEGORY_SPEND.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <div className="min-h-screen bg-[#f5f3ff] text-gray-900 pb-12">
      <DashboardSidebar active="charts" />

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

      <main className="max-w-7xl mx-auto px-5 lg:ml-64 pt-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-purple-700">Analytics</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1">
              Spending Charts
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              See where your money goes and spot patterns at a glance.
            </p>
          </div>
          <span className="self-start sm:self-auto rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-500 shadow-sm border border-purple-100">
            Last 7 days
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-purple-100/60">
            <p className="text-sm font-medium text-gray-500">Weekly spending</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              LKR {totalWeekly.toLocaleString()}
            </p>
            <p className="text-xs text-purple-700 mt-2 font-medium">
              Across 7 tracked days
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-purple-100/60">
            <p className="text-sm font-medium text-gray-500">Daily average</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              LKR {Math.round(totalWeekly / 7).toLocaleString()}
            </p>
            <p className="text-xs text-emerald-600 mt-2 font-medium">
              Keep your daily limit visible
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#9333ea] p-6 text-white shadow-xl">
            <p className="text-sm font-medium text-purple-200">Highest day</p>
            <p className="text-3xl font-bold mt-2">{highestDay.day}</p>
            <p className="text-xs text-purple-200 mt-2 font-medium">
              LKR {highestDay.amount.toLocaleString()} spent
            </p>
          </div>
        </div>

        <section className="rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Weekly spending activity
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Compare each day to your highest spending day.
              </p>
            </div>
            <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
              LKR
            </span>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-64 border-b border-gray-100">
            {WEEKLY_SPEND.map((item) => (
              <div
                key={item.day}
                className="flex flex-col items-center justify-end h-full gap-2"
              >
                <span className="text-[11px] font-semibold text-purple-700">
                  {item.amount.toLocaleString()}
                </span>
                <div className="w-full max-w-[48px] h-48 rounded-2xl bg-purple-50 flex items-end overflow-hidden">
                  <div
                    className="w-full rounded-2xl bg-gradient-to-t from-purple-700 to-purple-400 transition-all"
                    style={{ height: `${(item.amount / maxWeekly) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-gray-500">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Category breakdown
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Your largest spending areas.
                </p>
              </div>
              <span className="text-sm font-bold text-gray-900">
                LKR {totalCategorySpend.toLocaleString()}
              </span>
            </div>

            <div className="space-y-5">
              {CATEGORY_SPEND.map((category) => {
                const percentage = Math.round(
                  (category.amount / totalCategorySpend) * 100
                );

                return (
                  <div key={category.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold text-gray-700">
                        {category.name}
                      </span>
                      <span className="text-gray-500">
                        {percentage}% · LKR {category.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`${category.color} h-full rounded-full`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Monthly trend
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Spending over the last six months.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Improving
              </span>
            </div>

            <div className="flex items-end justify-between gap-3 h-48 border-b border-gray-100">
              {MONTHLY_TREND.map((item) => (
                <div
                  key={item.month}
                  className="flex flex-1 flex-col items-center justify-end gap-2 h-full"
                >
                  <div className="w-full max-w-[38px] rounded-t-xl bg-purple-100 flex items-end h-36 overflow-hidden">
                    <div
                      className="w-full rounded-t-xl bg-purple-600"
                      style={{ height: `${(item.amount / maxMonthly) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-500">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
