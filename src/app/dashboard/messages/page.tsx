"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import DashboardSidebar from "@/components/DashboardSidebar";
import ProfileAvatar from "@/components/ProfileAvatar";

export default function MessagesPage() {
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
        Loading your MoneyMate assistant...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f3ff] text-gray-900 pb-12">
      <DashboardSidebar active="messages" email={user?.email} />

      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-20">
        <div className="w-full px-5 py-4 flex items-center justify-between gap-4 dashboard-shell-offset lg:pr-8">
          <div className="flex items-center gap-3 lg:hidden">
            <BrandLogo size={56} className="rounded-full shadow-sm" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">MoneyMate</h1>
              <p className="text-xs text-gray-500">Daily Money Planner</p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={handleLogout}
              className="text-sm font-semibold text-purple-700 hover:text-white border border-purple-200 hover:bg-purple-700 px-4 py-2 rounded-xl transition"
            >
              Sign In
            </button>
            <ProfileAvatar email={user?.email} />
          </div>
        </div>
      </header>

      <main className="w-full px-5 dashboard-shell-offset lg:pr-8 pt-8 space-y-8">
        <div>
          <p className="text-sm font-semibold text-purple-700">MoneyMate AI</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">
            Your money planning assistant
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Ask questions, explore ideas, and make your next money move clearer.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          <section className="min-h-[650px] rounded-3xl bg-white shadow-sm border border-purple-100/60 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 font-bold">
                  AI
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">MoneyMate Assistant</h3>
                  <p className="flex items-center gap-2 text-xs text-emerald-600 mt-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Ready to help with your plan
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                UI preview
              </span>
            </div>

            <div className="flex-1 space-y-6 bg-gradient-to-b from-purple-50/40 to-white px-5 py-7 sm:px-8">
              <div className="flex items-start gap-3 max-w-2xl">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-700 text-xs font-bold text-white">
                  AI
                </div>
                <div className="rounded-2xl rounded-tl-md bg-white px-5 py-4 shadow-sm border border-purple-100">
                  <p className="text-sm leading-relaxed text-gray-700">
                    Hi! I&apos;m your MoneyMate assistant. I can help you plan a budget,
                    understand spending patterns, and set realistic savings goals.
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-end gap-3">
                <div className="max-w-md rounded-2xl rounded-tr-md bg-purple-700 px-5 py-4 text-white shadow-sm">
                  <p className="text-sm leading-relaxed">
                    How can I save more money this month?
                  </p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-200 text-xs font-bold text-gray-600">
                  You
                </div>
              </div>

              <div className="flex items-start gap-3 max-w-2xl">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-700 text-xs font-bold text-white">
                  AI
                </div>
                <div className="rounded-2xl rounded-tl-md bg-white px-5 py-4 shadow-sm border border-purple-100">
                  <p className="text-sm leading-relaxed text-gray-700">
                    Start by choosing one flexible category to reduce, then move that
                    amount into your savings goal. Small weekly changes are easier to
                    keep than one large cut.
                  </p>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="rounded-xl bg-purple-50 p-3">
                      <p className="text-xs font-semibold text-purple-800">Review</p>
                      <p className="text-[11px] text-purple-600 mt-1">Recent spending</p>
                    </div>
                    <div className="rounded-xl bg-purple-50 p-3">
                      <p className="text-xs font-semibold text-purple-800">Choose</p>
                      <p className="text-[11px] text-purple-600 mt-1">One category</p>
                    </div>
                    <div className="rounded-xl bg-purple-50 p-3">
                      <p className="text-xs font-semibold text-purple-800">Save</p>
                      <p className="text-[11px] text-purple-600 mt-1">The difference</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 bg-white p-4 sm:p-5">
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                <input
                  type="text"
                  placeholder="Ask your money assistant..."
                  aria-label="Ask your money assistant"
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
                <button
                  type="button"
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-700 text-white transition hover:bg-purple-800"
                >
                  ↑
                </button>
              </div>
              <p className="text-center text-[11px] text-gray-400 mt-3">
                Chat responses will be connected when the AI service is added.
              </p>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-3xl bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#9333ea] p-7 text-white shadow-xl">
              <p className="text-sm font-semibold text-purple-200">What I can help with</p>
              <div className="space-y-4 mt-5">
                <div className="flex gap-3">
                  <span className="text-lg">01</span>
                  <div>
                    <p className="text-sm font-semibold">Budget planning</p>
                    <p className="text-xs text-purple-200 mt-1">Build a simple monthly plan.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-lg">02</span>
                  <div>
                    <p className="text-sm font-semibold">Spending insights</p>
                    <p className="text-xs text-purple-200 mt-1">Find patterns in your activity.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-lg">03</span>
                  <div>
                    <p className="text-sm font-semibold">Savings goals</p>
                    <p className="text-xs text-purple-200 mt-1">Turn a goal into smaller steps.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-white p-6 shadow-sm border border-purple-100/60">
              <h3 className="font-bold text-gray-900">Try asking</h3>
              <div className="space-y-2 mt-4">
                <button type="button" className="w-full rounded-xl bg-purple-50 px-4 py-3 text-left text-sm font-medium text-purple-700 transition hover:bg-purple-100">
                  Plan my monthly budget
                </button>
                <button type="button" className="w-full rounded-xl bg-purple-50 px-4 py-3 text-left text-sm font-medium text-purple-700 transition hover:bg-purple-100">
                  Where can I cut spending?
                </button>
                <button type="button" className="w-full rounded-xl bg-purple-50 px-4 py-3 text-left text-sm font-medium text-purple-700 transition hover:bg-purple-100">
                  Help me set a savings goal
                </button>
              </div>
            </section>

            <Link
              href="/dashboard"
              className="block text-center text-sm font-semibold text-purple-700 hover:text-purple-900"
            >
              ← Back to dashboard
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}
