"use client";

import type { ReactNode } from "react";

interface LoginButtonProps {
  children: ReactNode;
  disabled?: boolean;
}

export default function LoginButton({
  children,
  disabled = false,
}: LoginButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="
        w-full
        h-[58px]
        rounded-full
        bg-gradient-to-r
        from-violet-500
        via-purple-500
        to-fuchsia-500
        text-white
        font-bold
        tracking-[5px]
        text-[17px]
        shadow-[0_0_35px_rgba(168,85,247,0.35)]
        transition-all
        duration-300
        hover:scale-[1.01]
        hover:shadow-[0_0_50px_rgba(168,85,247,0.55)]
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-70
      "
    >
      {children}
    </button>
  );
}