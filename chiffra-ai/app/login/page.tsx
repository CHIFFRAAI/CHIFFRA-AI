"use client";

import Image from "next/image";

import BackgroundGlow from "@/components/auth/BackgroundGlow";
import LoginCard from "@/components/auth/LoginCard";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090512] px-6">

      <BackgroundGlow />

      {/* Watermark */}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">

        <Image
          src="/brand/watermark.png"
          alt="Watermark"
          width={1450}
          height={1450}
          priority
          className="
            w-[110vw]
            max-w-[1250px]
            h-auto
            opacity-[0.028]
            rotate-[-0deg]
            select-none
          "
        />

      </div>

      {/* Login Glow Border */}

      <div className="relative">

        <div
          className="
            absolute
            -inset-[8px]
            rounded-[44px]
            border
            border-violet-400/35
            shadow-[0_0_40px_rgba(139,92,246,.28)]
          "
        />

        <LoginCard />

      </div>

    </main>
  );
}