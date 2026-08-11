"use client";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardWatermark from "@/components/dashboard/DashboardWatermark";
import {
  ArrowUpRight,
  CalendarDays,
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$48,650",
    change: "+23.5%",
    color: "violet",
    icon: DollarSign,
  },
  {
    title: "Total Profit",
    value: "$18,650",
    change: "+18.2%",
    color: "blue",
    icon: TrendingUp,
  },
  {
    title: "Total Sales",
    value: "1,250",
    change: "+15.7%",
    color: "green",
    icon: ShoppingBag,
  },
  {
    title: "New Customers",
    value: "320",
    change: "+12.4%",
    color: "amber",
    icon: Users,
  },
];

const insights = [
  {
    title: "Revenue is up 23.5% this week",
    text: "Your revenue growth is higher than last week. Keep it up!",
    icon: TrendingUp,
    color: "violet",
  },
  {
    title: "New customers increased",
    text: "You gained 48 new customers this week. Great job!",
    icon: Users,
    color: "green",
  },
  {
    title: "Top performing product",
    text: '"AI Analytics Pro" is your top selling product this week.',
    icon: Sparkles,
    color: "amber",
  },
];

const reports = [
  ["Sales Performance Report", "Analytics", "May 26, 2024", "Completed"],
  ["Revenue Summary", "Financial", "May 26, 2024", "Completed"],
  ["Customer Acquisition", "Analytics", "May 25, 2024", "Completed"],
  ["Marketing Campaign Report", "Marketing", "May 24, 2024", "Pending"],
  ["Product Performance", "Analytics", "May 24, 2024", "Completed"],
];

export default function DashboardPage() {
  return (
    <main className="flex h-screen min-h-0 w-full overflow-hidden bg-[#07050f] text-white">
      {/* SIDEBAR */}
      <DashboardSidebar />

      {/* RIGHT SIDE */}
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* HEADER */}
        <DashboardHeader />

        {/* MAIN */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <DashboardWatermark />

          <div className="relative z-10 h-full overflow-y-auto overflow-x-hidden px-5 py-5 lg:px-6 lg:py-5">
            {/* PAGE INTRO */}
            <div className="mb-5 flex items-end justify-between gap-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-400">
                  Business Overview
                </p>

                <h1 className="mt-1.5 text-[27px] font-semibold tracking-[-0.03em] text-white">
                  Good Morning, Ahmed 👋
                </h1>

                <p className="mt-1 text-[12px] text-white/40">
                  Here's what's happening with your business today.
                </p>
              </div>

              <button className="flex h-10 shrink-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 text-[11px] text-white/70 backdrop-blur-xl transition hover:border-violet-400/25 hover:bg-violet-500/[0.05]">
                <CalendarDays size={14} className="text-white/50" />
                <span>May 20, 2024 — May 26, 2024</span>
                <span className="text-white/30">⌄</span>
              </button>
            </div>

            {/* STAT CARDS */}
            <div className="grid grid-cols-4 gap-3">
              {stats.map((stat) => {
                const Icon = stat.icon;

                const iconColor =
                  stat.color === "violet"
                    ? "text-violet-300 bg-violet-500/[0.10] border-violet-400/20"
                    : stat.color === "blue"
                      ? "text-blue-300 bg-blue-500/[0.10] border-blue-400/20"
                      : stat.color === "green"
                        ? "text-emerald-300 bg-emerald-500/[0.10] border-emerald-400/20"
                        : "text-amber-300 bg-amber-500/[0.10] border-amber-400/20";

                return (
                  <div
                    key={stat.title}
                    className="relative h-[132px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0917]/80 p-4 backdrop-blur-xl"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border ${iconColor}`}
                      >
                        <Icon size={18} />
                      </div>

                      <ArrowUpRight
                        size={15}
                        className="text-white/30"
                      />
                    </div>

                    <p className="mt-2.5 text-[11px] text-white/45">
                      {stat.title}
                    </p>

                    <p className="mt-0.5 text-[24px] font-semibold tracking-tight text-white">
                      {stat.value}
                    </p>

                    <div className="mt-0.5 flex items-center gap-2">
                      <span className="text-[10px] font-medium text-emerald-400">
                        ↑ {stat.change.replace("+", "")}
                      </span>

                      <span className="text-[9px] text-white/25">
                        vs last month
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* MIDDLE ROW */}
            <div className="mt-3 grid min-h-0 grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)] gap-3">
              {/* REVENUE */}
              <div className="relative h-[300px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0917]/80 p-4 backdrop-blur-xl">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-[14px] font-semibold text-white">
                      Revenue Overview
                    </h2>

                    <p className="mt-1 text-[10px] text-white/30">
                      Revenue performance
                    </p>
                  </div>

                  <button className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[9px] text-white/50">
                    This Week ⌄
                  </button>
                </div>

                <div className="mt-4">
                  <span className="text-[22px] font-semibold text-white">
                    $48,650
                  </span>

                  <span className="ml-3 text-[10px] text-emerald-400">
                    +23.5%
                  </span>
                </div>

                {/* GRAPH */}
                <div className="absolute bottom-0 left-0 right-0 h-[175px]">
                  <svg
                    viewBox="0 0 900 190"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <defs>
                      <linearGradient
                        id="revenueFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#a855f7"
                          stopOpacity="0.28"
                        />
                        <stop
                          offset="100%"
                          stopColor="#a855f7"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    {[30, 70, 110, 150].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="900"
                        y2={y}
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                      />
                    ))}

                    <path
                      d="M0 150 L45 138 L80 145 L120 116 L155 128 L190 103 L225 111 L260 91 L300 105 L335 78 L370 86 L405 65 L440 83 L475 58 L510 73 L545 49 L580 67 L615 41 L650 56 L690 34 L725 50 L760 27 L795 42 L830 17 L860 31 L900 9 L900 190 L0 190 Z"
                      fill="url(#revenueFill)"
                    />

                    <path
                      d="M0 150 L45 138 L80 145 L120 116 L155 128 L190 103 L225 111 L260 91 L300 105 L335 78 L370 86 L405 65 L440 83 L475 58 L510 73 L545 49 L580 67 L615 41 L650 56 L690 34 L725 50 L760 27 L795 42 L830 17 L860 31 L900 9"
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>

              {/* AI INSIGHTS */}
              <div className="h-[300px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0917]/80 p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles size={15} className="text-violet-400" />
                    <h2 className="text-[14px] font-semibold">
                      AI Insights
                    </h2>
                  </div>

                  <button className="text-[9px] text-white/40 hover:text-violet-300">
                    View All
                  </button>
                </div>

                <p className="mt-0.5 text-[9px] text-white/30">
                  CHIFFRA Intelligence
                </p>

                <div className="mt-3 space-y-2">
                  {insights.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.018] p-3"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/[0.10] text-violet-300">
                          <Icon size={16} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-medium text-white/85">
                            {item.title}
                          </p>

                          <p className="mt-1 text-[9px] leading-4 text-white/35">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* BOTTOM CONTENT */}
            <div className="mt-3 grid grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] gap-3">
              {/* REPORTS */}
              <div className="rounded-2xl border border-white/[0.07] bg-[#0c0917]/80 p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[14px] font-semibold">
                      Recent Reports
                    </h2>

                    <p className="mt-1 text-[9px] text-white/30">
                      Your latest business reports
                    </p>
                  </div>

                  <button className="text-[10px] text-violet-300">
                    View All →
                  </button>
                </div>

                <div className="mt-4">
                  <div className="grid grid-cols-[1.5fr_1fr_1fr_0.8fr] border-b border-white/[0.06] pb-2 text-[8px] uppercase tracking-wider text-white/25">
                    <span>Report Name</span>
                    <span>Type</span>
                    <span>Date</span>
                    <span>Status</span>
                  </div>

                  {reports.map(([name, type, date, status]) => (
                    <div
                      key={name}
                      className="grid grid-cols-[1.5fr_1fr_1fr_0.8fr] items-center border-b border-white/[0.04] py-2.5 text-[9px]"
                    >
                      <span className="text-white/70">{name}</span>
                      <span className="text-white/35">{type}</span>
                      <span className="text-white/35">{date}</span>

                      <span
                        className={
                          status === "Pending"
                            ? "w-fit rounded-md bg-amber-500/10 px-2 py-1 text-amber-400"
                            : "w-fit rounded-md bg-emerald-500/10 px-2 py-1 text-emerald-400"
                        }
                      >
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* QUICK ACTIONS */}
              <div className="rounded-2xl border border-white/[0.07] bg-[#0c0917]/80 p-4 backdrop-blur-xl">
                <h2 className="text-[14px] font-semibold">
                  Quick Actions
                </h2>

                <p className="mt-1 text-[9px] text-white/30">
                  Get things done faster
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    ["📄", "Create Report"],
                    ["👤", "Add New Lead"],
                    ["📣", "Create Campaign"],
                    ["📈", "AI Analysis"],
                    ["↥", "Upload Data"],
                    ["▣", "Export Data"],
                  ].map(([icon, title]) => (
                    <button
                      key={title}
                      className="flex h-[72px] flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.018] transition hover:border-violet-400/20 hover:bg-violet-500/[0.04]"
                    >
                      <span className="text-[19px]">{icon}</span>
                      <span className="mt-2 text-[8px] text-white/55">
                        {title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FEATURE BAR */}
        <div className="relative z-20 flex h-[80px] shrink-0 border-t border-white/[0.07] bg-[#090711]/95 backdrop-blur-xl">
          {[
            ["✦", "Always Here", "Assistive touch AI companion"],
            ["✥", "Drag & Move", "Move me anywhere on the screen"],
            ["✦", "Smart Assistant", "Get instant answers and insights"],
            ["♩", "Voice Enabled", "Talk to me using your voice"],
            ["✋", "Edge Snap", "I'll snap to edges when you drop me"],
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="flex min-w-0 flex-1 items-center gap-3 border-r border-white/[0.06] px-4 last:border-r-0"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/[0.08] text-base text-violet-300 shadow-[0_0_18px_rgba(139,92,246,0.12)]">
                {icon}
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-white/90">
                  {title}
                </p>

                <p className="mt-0.5 max-w-[145px] text-[9px] leading-3.5 text-white/35">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}