"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

type SidebarIconName =
  | "dashboard"
  | "chart"
  | "card"
  | "calendar"
  | "message"
  | "user"
  | "settings";

type DashboardSidebarProps = {
  active: "dashboard" | "charts" | "calendar" | "profile" | "settings";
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

export default function DashboardSidebar({ active }: DashboardSidebarProps) {
  const activeClass =
    "flex items-center gap-4 rounded-xl bg-white/15 px-4 py-3 text-sm font-medium text-white";
  const inactiveClass =
    "flex items-center gap-4 rounded-xl px-4 py-3 text-sm text-purple-200 transition hover:bg-white/10 hover:text-white";

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 shrink-0 lg:flex">
      <div className="flex h-full w-full flex-col rounded-r-[28px] bg-[#4938aa] px-5 py-7 text-white shadow-2xl">
        <div className="flex items-center gap-3 px-2 pb-8">
          <BrandLogo size={46} className="shadow-sm" />
          <div>
            <p className="font-bold">MoneyMate</p>
            <p className="text-xs text-purple-200">Daily planner</p>
          </div>
        </div>

        <nav className="space-y-2" aria-label="Dashboard navigation">
          <Link
            href="/dashboard"
            aria-current={active === "dashboard" ? "page" : undefined}
            className={active === "dashboard" ? activeClass : inactiveClass}
          >
            <SidebarIcon name="dashboard" />
            Dashboard
          </Link>
          <Link
            href="/dashboard/charts"
            aria-current={active === "charts" ? "page" : undefined}
            className={active === "charts" ? activeClass : inactiveClass}
          >
            <SidebarIcon name="chart" />
            Charts
          </Link>
          <a href="/dashboard#summary" className={inactiveClass}>
            <SidebarIcon name="card" />
            Cards
          </a>
          <Link
            href="/dashboard/calendar"
            aria-current={active === "calendar" ? "page" : undefined}
            className={active === "calendar" ? activeClass : inactiveClass}
          >
            <SidebarIcon name="calendar" />
            Calendar
          </Link>
          <a href="/dashboard#transactions" className={inactiveClass}>
            <span className="flex items-center gap-4">
              <SidebarIcon name="message" />
              Messages
            </span>
            <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[10px] font-semibold">
              3
            </span>
          </a>
          <Link
            href="/dashboard/profile"
            aria-current={active === "profile" ? "page" : undefined}
            className={active === "profile" ? activeClass : inactiveClass}
          >
            <SidebarIcon name="user" />
            User Profile
          </Link>
          <Link
            href="/dashboard/settings"
            aria-current={active === "settings" ? "page" : undefined}
            className={active === "settings" ? activeClass : inactiveClass}
          >
            <SidebarIcon name="settings" />
            Settings
          </Link>
        </nav>
      </div>
    </aside>
  );
}
