"use client";

import {
  Bell,
  ChevronDown,
  HelpCircle,
  Search,
  Settings,
} from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="flex h-[77px] shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#090711]/80 px-8 backdrop-blur-xl">
      {/* SEARCH */}
      <div className="flex w-[390px] items-center">
        <div className="flex h-[46px] w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 transition focus-within:border-violet-400/30 focus-within:bg-violet-500/[0.03]">
          <Search
            size={18}
            className="text-white/35"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/30"
          />

          <span className="rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-white/35">
            ⌘ K
          </span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        {/* NOTIFICATIONS */}
        <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-white/60 transition hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-white">
          <Bell size={20} strokeWidth={1.8} />

          <span className="absolute right-1.5 top-1.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-violet-600 px-1 text-[9px] font-bold text-white shadow-[0_0_10px_rgba(139,92,246,0.8)]">
            3
          </span>
        </button>

        {/* HELP */}
        <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-white/60 transition hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-white">
          <HelpCircle size={20} strokeWidth={1.8} />
        </button>

        {/* SETTINGS */}
        <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-white/60 transition hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-white">
          <Settings size={20} strokeWidth={1.8} />
        </button>

        <div className="mx-2 h-9 w-px bg-white/[0.08]" />

        {/* PROFILE */}
        <button className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-white/[0.03]">
          <div className="relative">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-violet-400/30 bg-violet-600/20 text-[14px] font-bold text-white shadow-[0_0_18px_rgba(139,92,246,0.2)]">
              AK
            </div>

            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#090711] bg-emerald-400" />
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-[13px] font-semibold text-white">
              Ahmed Khan
            </p>

            <p className="mt-0.5 text-[11px] text-white/35">
              Admin
            </p>
          </div>

          <ChevronDown
            size={16}
            className="ml-3 text-white/35"
          />
        </button>
      </div>
    </header>
  );
}