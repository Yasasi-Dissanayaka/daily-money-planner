"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import DashboardSidebar from "@/components/DashboardSidebar";

type Theme = "light" | "dark";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    return window.localStorage.getItem("moneymate-theme") === "dark"
      ? "dark"
      : "light";
  });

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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("moneymate-theme", theme);
  }, [theme]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3ff] text-purple-800 font-semibold">
        Loading your MoneyMate settings...
      </div>
    );
  }

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-[#f5f3ff] text-gray-900 pb-12"
    >
      <DashboardSidebar active="settings" />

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
        <div>
          <p className="text-sm font-semibold text-purple-700">Workspace</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">Settings</h2>
          <p className="text-gray-500 text-sm mt-2">
            Customize how MoneyMate works for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="settings-card rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <h3 className="text-lg font-bold text-gray-900">General</h3>
            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="block text-sm font-semibold text-gray-700 mb-2">
                  Currency
                </span>
                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100">
                  <option>LKR — Sri Lankan Rupee</option>
                  <option>USD — US Dollar</option>
                  <option>EUR — Euro</option>
                </select>
              </label>
              <label className="block">
                <span className="block text-sm font-semibold text-gray-700 mb-2">
                  Week starts on
                </span>
                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100">
                  <option>Monday</option>
                  <option>Sunday</option>
                </select>
              </label>
              <label className="block">
                <span className="block text-sm font-semibold text-gray-700 mb-2">
                  Date format
                </span>
                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100">
                  <option>MMM DD, YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </label>
            </div>
          </section>

          <section className="settings-card rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
            <div className="mt-6 space-y-5">
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-gray-800">
                    Budget alerts
                  </span>
                  <span className="block text-xs text-gray-500 mt-1">
                    Get notified when spending approaches a category limit.
                  </span>
                </span>
                <input type="checkbox" defaultChecked className="mt-1 h-4 w-4 accent-purple-600" />
              </label>
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-gray-800">
                    Weekly digest
                  </span>
                  <span className="block text-xs text-gray-500 mt-1">
                    Receive a simple summary of your weekly activity.
                  </span>
                </span>
                <input type="checkbox" defaultChecked className="mt-1 h-4 w-4 accent-purple-600" />
              </label>
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-gray-800">
                    Savings nudges
                  </span>
                  <span className="block text-xs text-gray-500 mt-1">
                    See occasional prompts to stay close to your savings goal.
                  </span>
                </span>
                <input type="checkbox" className="mt-1 h-4 w-4 accent-purple-600" />
              </label>
            </div>
          </section>

          <section className="settings-card rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <h3 className="text-lg font-bold text-gray-900">Appearance</h3>
            <p className="text-sm text-gray-500 mt-1">
              Choose the look that feels best for your daily planning.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                onClick={() => {
                  setTheme("light");
                  setSaved(false);
                }}
                aria-pressed={theme === "light"}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  theme === "light"
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <span className="block h-8 rounded-lg bg-white shadow-sm" />
                <span className="block text-sm font-semibold text-purple-800 mt-3">
                  Light
                </span>
                <span className="block text-xs text-purple-600 mt-1">
                  {theme === "light" ? "Selected theme" : "Use light theme"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheme("dark");
                  setSaved(false);
                }}
                aria-pressed={theme === "dark"}
                className={`rounded-2xl border-2 bg-gray-900 p-4 text-left transition ${
                  theme === "dark" ? "border-purple-400" : "border-gray-200"
                }`}
              >
                <span className="block h-8 rounded-lg bg-gray-700" />
                <span className="block text-sm font-semibold text-white mt-3">Dark</span>
                <span className="block text-xs text-gray-400 mt-1">
                  {theme === "dark" ? "Selected theme" : "Use dark theme"}
                </span>
              </button>
            </div>
          </section>

          <section className="settings-card rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <h3 className="text-lg font-bold text-gray-900">Data & privacy</h3>
            <p className="text-sm text-gray-500 mt-1">
              Your account is currently signed in as {user?.email}.
            </p>
            <div className="mt-6 rounded-2xl bg-purple-50 p-4">
              <p className="text-sm font-semibold text-purple-900">Your data stays yours.</p>
              <p className="text-xs leading-relaxed text-purple-700 mt-1">
                Transactions are kept within your account and are only shown to you.
              </p>
            </div>
            <button
              type="button"
              className="mt-5 rounded-xl border border-purple-200 px-4 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
            >
              Export my data
            </button>
          </section>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-800"
          >
            {saved ? "Settings saved" : "Save settings"}
          </button>
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-purple-700 hover:text-purple-900"
          >
            ← Back to dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
