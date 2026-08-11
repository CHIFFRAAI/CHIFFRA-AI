"use client";

import Image from "next/image";

export default function DashboardWatermark() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <Image
        src="/brand/watermark.png"
        alt=""
        fill
        priority={false}
        className="object-contain object-center opacity-[0.055]"
      />

      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.035] blur-[120px]" />
    </div>
  );
}