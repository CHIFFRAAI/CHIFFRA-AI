"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface BrandLogoProps {
  size?: number;
  glow?: boolean;
}

export default function BrandLogo({
  size = 260,
  glow = true,
}: BrandLogoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{
        opacity: 1,
        scale: [1, 1.02, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileTap={{ scale: 1.05 }}
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {glow && (
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: size * 0.9,
            height: size * 0.9,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139,92,246,.8), rgba(139,92,246,0))",
            filter: "blur(45px)",
            zIndex: 0,
          }}
        />
      )}

      <div
  style={{
    position: "relative",
    width: size,
    height: size,
    zIndex: 2,
    transform: "scale(2.4)",
  }}
>
        <Image
          src="/brand/logo.png"
          alt="CHIFFRA AI"
          fill
          priority
          className="object-contain"
        />
      </div>
    </motion.div>
  );
}