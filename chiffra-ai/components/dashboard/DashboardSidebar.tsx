"use client";

import { useState } from "react";
import {
  BarChart3,
  FileText,
  LayoutDashboard,
  Megaphone,
  Package,
  Settings,
  ShoppingCart,
  Sparkles,
  Users,
  WalletCards,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";

const mainNavigation = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    label: "Analytics",
    icon: BarChart3,
  },
  {
    label: "AI Insights",
    icon: Sparkles,
  },
  {
    label: "Reports",
    icon: FileText,
  },
];

const businessNavigation = [
  {
    label: "Sales",
    icon: ShoppingCart,
  },
  {
    label: "Customers",
    icon: Users,
  },
  {
    label: "Products",
    icon: Package,
  },
  {
    label: "Campaigns",
    icon: Megaphone,
  },
  {
    label: "Expenses",
    icon: WalletCards,
  },
];

export default function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex h-full shrink-0 flex-col overflow-hidden border-r border-white/[0.07] bg-[#090711]/95 backdrop-blur-xl transition-all duration-300 ${
        collapsed ? "w-[78px]" : "w-[270px]"
      }`}
    >
      {/* SIDEBAR PURPLE GLOW */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />

      {/* =========================
          BRAND HEADER
      ========================== */}
      <div
        className={`relative flex h-[125px] shrink-0 items-center border-b border-white/[0.06] ${
          collapsed ? "justify-center px-3" : "px-5"
        }`}
      >
        <div
          className={`flex items-center transition-all duration-300 ${
            collapsed ? "justify-center" : "gap-3"
          }`}
        >
          {/* LOGO */}
          <div className="relative shrink-0">
            <Image
              src="/brand/logo.png"
              alt="CHIFFRA AI"
              width={collapsed ? 42 : 58}
              height={collapsed ? 42 : 58}
              priority
              className={`object-contain transition-all duration-300 ${
                collapsed ? "h-[42px] w-[42px]" : "h-[58px] w-[58px]"
              }`}
            />
          </div>

          {/* BRAND NAME */}
          {!collapsed && (
            <div className="flex min-w-0 flex-col leading-none">
              <div className="flex items-baseline whitespace-nowrap tracking-[0.04em]">
                <span className="text-[22px] font-bold text-white">
                  CHIFFRA
                </span>

                <span className="text-[22px] font-bold text-lime-400">
                  AI
                </span>
              </div>

              <span className="mt-2 whitespace-nowrap text-[8px] font-medium tracking-[0.13em] text-white/35">
                DECODE YOUR NUMBERS, GROW YOUR REVENUE
              </span>
            </div>
          )}
        </div>

        {/* COLLAPSE BUTTON */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`absolute z-20 flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-[#100b1c] text-white/50 transition-all duration-200 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-violet-300 ${
            collapsed ? "-right-3 top-1/2 -translate-y-1/2" : "right-3 top-4"
          }`}
        >
          {collapsed ? (
            <ChevronRight size={15} />
          ) : (
            <ChevronLeft size={15} />
          )}
        </button>
      </div>

      {/* =========================
          NAVIGATION
      ========================== */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div
          className={`h-full overflow-y-auto py-7 ${
            collapsed ? "px-3" : "px-4"
          }`}
        >
          {/* MAIN */}
          <div>
            {!collapsed && (
              <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.18em] text-white/35">
                MAIN
              </p>
            )}

            <nav className="space-y-1.5">
              {mainNavigation.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="group relative">
                    <button
                      className={`relative flex h-[44px] w-full items-center rounded-xl transition-all duration-200 ${
                        collapsed
                          ? "justify-center px-0"
                          : "gap-3 px-4"
                      } ${
                        item.active
                          ? "border border-violet-400/30 bg-gradient-to-r from-violet-600/35 via-violet-500/20 to-violet-500/[0.08] text-white shadow-[0_0_28px_rgba(139,92,246,0.20)]"
                          : "border border-transparent text-white/55 hover:border-white/[0.06] hover:bg-white/[0.035] hover:text-white/85"
                      }`}
                    >
                      {/* ACTIVE INDICATOR */}
                      {item.active && (
                        <span className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                      )}

                      <Icon
                        size={collapsed ? 21 : 19}
                        strokeWidth={item.active ? 2.2 : 1.8}
                        className={
                          item.active
                            ? "text-violet-300"
                            : "text-white/45 group-hover:text-violet-300"
                        }
                      />

                      {!collapsed && (
                        <span className="text-[14px] font-medium">
                          {item.label}
                        </span>
                      )}
                    </button>

                    {/* TOOLTIP */}
                    {collapsed && (
                      <div className="pointer-events-none absolute left-[62px] top-1/2 z-50 -translate-y-1/2 translate-x-1 opacity-0 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#151021] px-3 py-2 text-[11px] font-medium text-white shadow-xl transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
                        {item.label}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* BUSINESS */}
          <div className="mt-8">
            {!collapsed && (
              <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.18em] text-white/35">
                BUSINESS
              </p>
            )}

            <nav className="space-y-1.5">
              {businessNavigation.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="group relative">
                    <button
                      className={`flex h-[42px] w-full items-center rounded-xl border border-transparent text-left text-white/55 transition-all duration-200 hover:border-white/[0.06] hover:bg-white/[0.035] hover:text-white/90 ${
                        collapsed
                          ? "justify-center px-0"
                          : "gap-3 px-4"
                      }`}
                    >
                      <Icon
                        size={collapsed ? 20 : 18}
                        strokeWidth={1.8}
                        className="text-white/40 transition group-hover:text-violet-300"
                      />

                      {!collapsed && (
                        <span className="text-[14px] font-medium">
                          {item.label}
                        </span>
                      )}
                    </button>

                    {/* TOOLTIP */}
                    {collapsed && (
                      <div className="pointer-events-none absolute left-[62px] top-1/2 z-50 -translate-y-1/2 translate-x-1 opacity-0 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#151021] px-3 py-2 text-[11px] font-medium text-white shadow-xl transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
                        {item.label}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* =========================
          UPGRADE CARD
      ========================== */}
      {!collapsed && (
        <div className="relative shrink-0 px-4 pb-4">
          <div className="relative overflow-hidden rounded-2xl border border-violet-400/15 bg-gradient-to-br from-violet-600/[0.16] via-violet-500/[0.07] to-transparent p-5 shadow-[0_0_35px_rgba(124,58,237,0.08)]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl" />

            <div className="relative flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 shadow-[0_0_25px_rgba(139,92,246,0.25)]">
                <Sparkles
                  size={23}
                  className="text-violet-300"
                />
              </div>
            </div>

            <h3 className="relative mt-4 text-center text-[15px] font-semibold text-violet-300">
              Upgrade to Pro
            </h3>

            <p className="relative mt-2 text-center text-[11px] leading-5 text-white/40">
              Unlock advanced AI insights and exclusive reporting features.
            </p>

            <button className="relative mt-4 flex h-10 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-[12px] font-semibold text-white shadow-[0_0_22px_rgba(139,92,246,0.28)] transition hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]">
              Upgrade Now
              <span className="ml-2 text-base">→</span>
            </button>
          </div>
        </div>
      )}

      {/* COLLAPSED PRO ICON */}
      {collapsed && (
        <div className="relative shrink-0 px-3 pb-4">
          <div className="group relative">
            <button className="flex h-[48px] w-full items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.08] text-violet-300 shadow-[0_0_22px_rgba(139,92,246,0.10)] hover:bg-violet-500/[0.14]">
              <Sparkles size={20} />
            </button>

            <div className="pointer-events-none absolute left-[62px] top-1/2 z-50 -translate-y-1/2 translate-x-1 opacity-0 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#151021] px-3 py-2 text-[11px] font-medium text-white shadow-xl transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
              Upgrade to Pro
            </div>
          </div>
        </div>
      )}

      {/* =========================
          SETTINGS
      ========================== */}
      <div
        className={`shrink-0 border-t border-white/[0.06] py-3 ${
          collapsed ? "px-3" : "px-4"
        }`}
      >
        <div className="group relative">
          <button
            className={`flex h-[42px] w-full items-center rounded-xl text-white/55 transition hover:bg-white/[0.035] hover:text-white ${
              collapsed
                ? "justify-center px-0"
                : "gap-3 px-4"
            }`}
          >
            <Settings size={collapsed ? 20 : 18} strokeWidth={1.8} />

            {!collapsed && (
              <span className="text-[14px] font-medium">
                Settings
              </span>
            )}
          </button>

          {collapsed && (
            <div className="pointer-events-none absolute left-[62px] top-1/2 z-50 -translate-y-1/2 translate-x-1 opacity-0 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#151021] px-3 py-2 text-[11px] font-medium text-white shadow-xl transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
              Settings
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}