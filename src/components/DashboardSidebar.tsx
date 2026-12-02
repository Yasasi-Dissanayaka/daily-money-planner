"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";
import ProfileAvatar from "@/components/ProfileAvatar";

type SidebarIconName =
  | "dashboard"
  | "chart"
  | "card"
  | "calendar"
  | "message"
  | "assistant"
  | "user"
  | "settings";

type DashboardSidebarProps = {
  active:
    | "dashboard"
    | "charts"
    | "calendar"
    | "messages"
    | "profile"
    | "settings";
  email?: string | null;
};

function SidebarIcon({ name }: { name: SidebarIconName }) {
  const commonProps = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "dashboard") {
    return (
      <svg {...commonProps}>
        <rect x="4" y="4" width="6" height="6" />
        <rect x="14" y="4" width="6" height="6" />
        <rect x="4" y="14" width="6" height="6" />
        <rect x="14" y="14" width="6" height="6" />
      </svg>
    );
  }

  if (name === "chart") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }

  if (name === "card") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18" />
      </svg>
    );
  }

  if (name === "calendar") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    );
  }

  if (name === "message") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (name === "assistant") {
    return (
      <svg {...commonProps}>
        <rect x="5" y="7" width="14" height="12" rx="3" />
        <path d="M12 4v3M8 22h8M8 13h.01M16 13h.01M9 16h6" />
      </svg>
    );
  }

  if (name === "user") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.2 3.1-5 7-5s6.2 1.8 7 5" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.6-1H6v-2.6h.4A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2H15V5a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14H21a1.7 1.7 0 0 0-1.6 1Z" />
    </svg>
  );
}

function SidebarTooltip({
  label,
  collapsed,
}: {
  label: string;
  collapsed: boolean;
}) {
  if (!collapsed) return null;

  return (
    <span className="pointer-events-none absolute left-[calc(100%+0.75rem)] top-1/2 z-50 w-max -translate-y-1/2 translate-x-0 rounded-xl bg-white px-3.5 py-2 text-sm font-semibold text-purple-800 opacity-0 shadow-xl ring-1 ring-purple-100 transition-all duration-150 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:translate-x-1 group-focus-visible:opacity-100">
      {label}
    </span>
  );
}

export default function DashboardSidebar({ active, email }: DashboardSidebarProps) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("moneymate-sidebar-collapsed") === "true";
  });

  useEffect(() => {
    document.documentElement.dataset.sidebarCollapsed = String(collapsed);
    window.localStorage.setItem("moneymate-sidebar-collapsed", String(collapsed));
  }, [collapsed]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  const activeClass =
    "flex items-center gap-4 rounded-xl bg-white/15 px-4 py-3 text-sm font-medium text-white transition-all";
  const inactiveClass =
    "flex items-center gap-4 rounded-xl px-4 py-3 text-sm text-purple-200 transition hover:bg-white/10 hover:text-white";
  const linkClass = (isActive: boolean) =>
    `${isActive ? activeClass : inactiveClass} relative group ${
      collapsed ? "justify-center px-0" : ""
    }`;

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 hidden shrink-0 transition-[width] duration-300 lg:flex ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div
        className={`flex h-full w-full flex-col rounded-r-[28px] bg-[#4938aa] py-7 text-white shadow-2xl transition-[padding] duration-300 ${
          collapsed ? "px-3" : "px-5"
        }`}
      >
        <div className="flex flex-col gap-4 px-1 pb-8">
          <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
            <BrandLogo size={46} className="shadow-sm" />
            {!collapsed && (
              <div>
                <p className="font-bold">MoneyMate</p>
                <p className="text-xs text-purple-200">Daily planner</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((current) => !current)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`flex items-center rounded-xl py-2 text-xs text-purple-200 transition hover:bg-white/10 hover:text-white ${
              collapsed ? "justify-center" : "justify-center gap-2"
            }`}
          >
            <span className="text-lg leading-none">{collapsed ? "›" : "‹"}</span>
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>

        <nav className="space-y-2" aria-label="Dashboard navigation">
          <Link
            href="/dashboard"
            aria-label="Dashboard"
            aria-current={active === "dashboard" ? "page" : undefined}
            className={linkClass(active === "dashboard")}
          >
            <SidebarIcon name="dashboard" />
            {!collapsed && "Dashboard"}
            <SidebarTooltip label="Dashboard" collapsed={collapsed} />
          </Link>
          <Link
            href="/dashboard/charts"
            aria-label="Charts"
            aria-current={active === "charts" ? "page" : undefined}
            className={linkClass(active === "charts")}
          >
            <SidebarIcon name="chart" />
            {!collapsed && "Charts"}
            <SidebarTooltip label="Charts" collapsed={collapsed} />
          </Link>
          <a
            href="/dashboard#summary"
            aria-label="Cards"
            className={linkClass(false)}
          >
            <SidebarIcon name="card" />
            {!collapsed && "Cards"}
            <SidebarTooltip label="Cards" collapsed={collapsed} />
          </a>
          <Link
            href="/dashboard/calendar"
            aria-label="Calendar"
            aria-current={active === "calendar" ? "page" : undefined}
            className={linkClass(active === "calendar")}
          >
            <SidebarIcon name="calendar" />
            {!collapsed && "Calendar"}
            <SidebarTooltip label="Calendar" collapsed={collapsed} />
          </Link>
          <Link
            href="/dashboard/messages"
            aria-label="MoneyMate AI"
            aria-current={active === "messages" ? "page" : undefined}
            className={linkClass(active === "messages")}
          >
            <SidebarIcon name="assistant" />
            {!collapsed && "MoneyMate AI"}
            <SidebarTooltip label="MoneyMate AI" collapsed={collapsed} />
          </Link>
          <Link
            href="/dashboard/profile"
            aria-label="User Profile"
            aria-current={active === "profile" ? "page" : undefined}
            className={linkClass(active === "profile")}
          >
            <SidebarIcon name="user" />
            {!collapsed && "User Profile"}
            <SidebarTooltip label="User Profile" collapsed={collapsed} />
          </Link>
          <Link
            href="/dashboard/settings"
            aria-label="Settings"
            aria-current={active === "settings" ? "page" : undefined}
            className={linkClass(active === "settings")}
          >
            <SidebarIcon name="settings" />
            {!collapsed && "Settings"}
            <SidebarTooltip label="Settings" collapsed={collapsed} />
          </Link>
        </nav>

        <div className="mt-auto border-t border-white/15 pt-5">
          <div
            className={`rounded-2xl bg-white/10 p-3 ${
              collapsed ? "flex justify-center p-2" : ""
            }`}
          >
            <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
              <ProfileAvatar email={email} />
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white">Your profile</p>
                  <p className="mt-1 max-w-[145px] break-words text-[11px] leading-4 text-purple-200">
                    {email || "MoneyMate user"}
                  </p>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sign out"
            className={`group relative mt-4 flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm text-purple-200 transition hover:bg-white/10 hover:text-white ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6" />
            </svg>
            {!collapsed && "Sign Out"}
            <SidebarTooltip label="Sign Out" collapsed={collapsed} />
          </button>
        </div>
      </div>
    </aside>
  );
}
