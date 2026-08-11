"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import BrandLogo from "@/components/brand/BrandLogo";
import Typewriter from "@/components/brand/Typewriter";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="splash-screen">
      {/* Watermark */}
      <img
        src="/brand/watermark.png"
        alt="CHIFFRA AI Watermark"
        className="watermark"
      />

      {/* Logo */}
      <BrandLogo size={260} glow />

      {/* Brand Name */}
      <motion.h1
        className="brand-title"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.35,
          ease: "easeOut",
        }}
      >
        CHIFFRA <span>AI</span>
      </motion.h1>

      <div className="glow-line"></div>

      <Typewriter />
    </main>
  );
}