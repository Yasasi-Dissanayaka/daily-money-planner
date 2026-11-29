"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import DashboardSidebar from "@/components/DashboardSidebar";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [month, setMonth] = useState(new Date(2026, 10, 1));
  const [selectedDay, setSelectedDay] = useState(29);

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

  const calendar = useMemo(() => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    return Array.from({ length: firstDay + daysInMonth }, (_, index) =>
      index < firstDay ? null : index - firstDay + 1
    );
  }, [month]);

  const monthLabel = month.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3ff] text-purple-800 font-semibold">
        Loading your MoneyMate calendar...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f3ff] text-gray-900 pb-12">
      <DashboardSidebar active="calendar" />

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
          <p className="text-sm font-semibold text-purple-700">Planning</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">
            Calendar
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Keep track of important money days and upcoming plans.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-6">
          <section className="rounded-3xl bg-white p-6 md:p-8 shadow-sm border border-purple-100/60">
            <div className="flex items-center justify-between mb-7">
              <button
                type="button"
                onClick={() =>
                  setMonth(
                    (current) =>
                      new Date(current.getFullYear(), current.getMonth() - 1, 1)
                  )
                }
                aria-label="Previous month"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-100 text-xl text-purple-700 transition hover:bg-purple-50"
              >
                ‹
              </button>
              <h3 className="text-xl font-bold text-gray-900">{monthLabel}</h3>
              <button
                type="button"
                onClick={() =>
                  setMonth(
                    (current) =>
                      new Date(current.getFullYear(), current.getMonth() + 1, 1)
                  )
                }
                aria-label="Next month"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-100 text-xl text-purple-700 transition hover:bg-purple-50"
              >
                ›
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-400"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {calendar.map((day, index) => (
                <div key={`${day ?? "empty"}-${index}`} className="min-h-16">
                  {day && (
                    <button
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`h-full min-h-16 w-full rounded-2xl p-2 text-left transition ${
                        selectedDay === day
                          ? "bg-purple-700 text-white shadow-lg shadow-purple-200"
                          : "text-gray-700 hover:bg-purple-50"
                      }`}
                    >
                      <span className="text-sm font-semibold">{day}</span>
                      {day === 29 && (
                        <span
                          className={`mt-2 block h-1.5 w-1.5 rounded-full ${
                            selectedDay === day ? "bg-white" : "bg-purple-500"
                          }`}
                        />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <aside className="rounded-3xl bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#9333ea] p-7 text-white shadow-xl">
            <p className="text-sm font-medium text-purple-200">Selected day</p>
            <h3 className="text-2xl font-bold mt-2">
              {month.toLocaleDateString("en-US", { month: "short" })} {selectedDay}
            </h3>
            <div className="mt-8 rounded-2xl bg-white/10 p-5">
              <p className="text-sm font-semibold">No transactions yet</p>
              <p className="text-sm leading-relaxed text-purple-100 mt-2">
                Add an income or expense from your dashboard to keep this day up to date.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
            >
              Add a transaction
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}
