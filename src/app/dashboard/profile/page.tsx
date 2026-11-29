"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import DashboardSidebar from "@/components/DashboardSidebar";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [saved, setSaved] = useState(false);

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

  const initials = useMemo(() => {
    const email = user?.email ?? "MM";
    return email.slice(0, 2).toUpperCase();
  }, [user?.email]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3ff] text-purple-800 font-semibold">
        Loading your MoneyMate profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f3ff] text-gray-900 pb-12">
      <DashboardSidebar active="profile" />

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
          <p className="text-sm font-semibold text-purple-700">Account</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">
            User Profile
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Manage your MoneyMate account details and preferences.
          </p>
        </div>

        <section className="rounded-3xl bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#9333ea] p-7 md:p-9 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 text-2xl font-bold shadow-inner">
              {initials}
            </div>
            <div>
              <p className="text-2xl font-bold">MoneyMate Member</p>
              <p className="text-purple-200 mt-1">{user?.email}</p>
              <span className="inline-flex mt-3 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                Account active
              </span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <h3 className="text-lg font-bold text-gray-900">Account details</h3>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Email address
                </p>
                <p className="text-sm font-semibold text-gray-800 mt-1 break-all">
                  {user?.email}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Sign-in method
                </p>
                <p className="text-sm font-semibold text-gray-800 mt-1">
                  Email and password
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Account ID
                </p>
                <p className="text-sm font-mono text-gray-600 mt-1 break-all">
                  {user?.uid}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-7 shadow-sm border border-purple-100/60">
            <h3 className="text-lg font-bold text-gray-900">Preferences</h3>
            <div className="mt-6 space-y-5">
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-gray-800">
                    Weekly spending summary
                  </span>
                  <span className="block text-xs text-gray-500 mt-1">
                    Keep your weekly overview visible on the dashboard.
                  </span>
                </span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 h-4 w-4 accent-purple-600"
                />
              </label>
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-gray-800">
                    Budget reminders
                  </span>
                  <span className="block text-xs text-gray-500 mt-1">
                    Get a gentle reminder when a category needs attention.
                  </span>
                </span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 h-4 w-4 accent-purple-600"
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() => setSaved(true)}
              className="mt-8 rounded-xl bg-purple-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
            >
              {saved ? "Preferences saved" : "Save preferences"}
            </button>
          </section>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex text-sm font-semibold text-purple-700 hover:text-purple-900"
        >
          ← Back to dashboard
        </Link>
      </main>
    </div>
  );
}
