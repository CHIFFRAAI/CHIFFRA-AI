"use client";

import { useRouter } from "next/navigation";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center,#28144d 0%,#12081d 70%,#07040d 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        textAlign: "center",
        padding: "40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Watermark */}
      <img
        src="/brand/watermark.png"
        alt="CHIFFRA AI Watermark"
        style={{
          position: "absolute",
          width: "90%",
          opacity: 0.018,
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      {/* Brand Name */}
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: 800,
          letterSpacing: "6px",
          marginBottom: "24px",
          zIndex: 2,
        }}
      >
        <span style={{ color: "#fff" }}>CHIFFRA </span>
        <span style={{ color: "#A6E22E" }}>AI</span>
      </h1>

      {/* Description */}
      <p
        style={{
          maxWidth: "700px",
          fontSize: "1.15rem",
          lineHeight: 1.8,
          color: "#d1d5db",
          zIndex: 2,
        }}
      >
        Your AI Business Co-Founder that helps you analyze revenue,
        products, inventory, expenses and business growth through
        intelligent insights and real-time analytics.
      </p>

      {/* Button */}
      <button
        onClick={() => router.push("/onboarding")}
        style={{
          marginTop: "50px",
          padding: "16px 42px",
          border: "1px solid rgba(139,92,246,0.35)",
          borderRadius: "14px",
          background: "linear-gradient(135deg,#8b5cf6,#6d28d9)",
          color: "#fff",
          fontSize: "1rem",
          fontWeight: 700,
          letterSpacing: "1px",
          cursor: "pointer",
          zIndex: 2,
          boxShadow: "0 0 25px rgba(139,92,246,.35)",
          transition: "all .3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow =
            "0 0 35px rgba(139,92,246,.55)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 0 25px rgba(139,92,246,.35)";
        }}
      >
        EXPLORE CHIFFRA →
      </button>
    </main>
  );
}