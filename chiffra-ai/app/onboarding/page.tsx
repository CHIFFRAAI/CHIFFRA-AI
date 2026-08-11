"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, ChartColumn, Rocket } from "lucide-react";

const slides = [
  {
    icon: Bot,
    title: "Your AI Business Co-Founder",
    description:
      "Analyze revenue, products, expenses and business performance with AI-powered insights.",
  },
  {
    icon: ChartColumn,
    title: "Decode Your Numbers",
    description:
      "Track profit, sales, inventory and financial performance from one intelligent dashboard.",
  },
  {
    icon: Rocket,
    title: "Grow Your Revenue",
    description:
      "Receive daily CEO reports, smart recommendations and actionable business insights.",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);

  const Icon = slides[current].icon;

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-white"
      style={{
        background:
          "radial-gradient(circle at center,#28144d 0%,#12081d 70%,#07040d 100%)",
      }}
    >
      {/* Watermark */}
      <img
        src="/brand/watermark.png"
        alt="Watermark"
        className="pointer-events-none absolute w-[90%] select-none opacity-[0.018]"
      />

      {/* Skip */}
      <button
        onClick={() => router.push("/login")}
        className="absolute right-8 top-8 text-sm text-gray-400 hover:text-white transition"
      >
        Skip
      </button>

      <div className="relative z-10 w-full max-w-3xl text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.45 }}
          >
            {/* Icon */}
            <div className="mx-auto mb-10 flex h-36 w-36 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10 shadow-[0_0_50px_rgba(139,92,246,.25)]">
              <Icon size={72} className="text-violet-400" />
            </div>

            {/* Title */}
            <h1 className="mb-6 text-5xl font-extrabold">
              {slides[current].title}
            </h1>

            {/* Description */}
            <p className="mx-auto max-w-2xl text-xl leading-9 text-gray-300">
              {slides[current].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="mt-12 flex justify-center gap-3">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`transition-all duration-300 ${
                current === index
                  ? "h-3 w-10 rounded-full bg-violet-500"
                  : "h-3 w-3 rounded-full bg-gray-600"
              }`}
            />
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-16 flex items-center justify-between text-lg font-medium">
          {/* Previous */}
          {current > 0 ? (
            <button
              onClick={prev}
              className="text-gray-400 transition hover:text-white"
            >
              ← Previous
            </button>
          ) : (
            <div />
          )}

          {/* Next / Explore */}
          {current === slides.length - 1 ? (
            <button
              onClick={() => router.push("/login")}
              className="text-xl font-bold tracking-wide text-violet-400 transition hover:text-white"
            >
              EXPLORE CHIFFRA →
            </button>
          ) : (
            <button
              onClick={next}
              className="text-xl font-bold tracking-wide text-violet-400 transition hover:text-white"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </main>
  );
}