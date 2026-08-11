"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import LoginButton from "./LoginButton";
import SocialButton from "./SocialButton";
import Divider from "./Divider";

export default function LoginCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    /*
     * DEMO LOGIN
     *
     * Email:
     * admin@chiffra.ai
     *
     * Password:
     * Chiffra@123
     */

    const demoEmail = "admin@chiffra.ai";
    const demoPassword = "Chiffra@123";

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (
      email.trim().toLowerCase() !== demoEmail ||
      password !== demoPassword
    ) {
      setError("Invalid email or password.");
      return;
    }

    setIsLoggingIn(true);

    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 700);
  };

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col">
      
      {/* =========================
          LOGO
      ========================= */}

      <div className="mb-3 flex justify-center">
        <Image
          src="/brand/logo.png"
          alt="CHIFFRA AI Logo"
          width={180}
          height={120}
          className="
            h-auto
            w-[180px]
            object-contain
            drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]
            md:w-[200px]
          "
          priority
        />
      </div>

      {/* =========================
          HEADER
      ========================= */}

      <div className="mb-7 text-center">

        <h1 className="mb-1 flex items-center justify-center gap-2 text-3xl font-extrabold tracking-wider">
          <span className="text-white">
            CHIFFRA
          </span>

          <span className="text-[#A3E635]">
            AI
          </span>
        </h1>

        <h2 className="mb-2 text-2xl font-bold tracking-wide text-white">
          Welcome Back
        </h2>

        <p className="mx-auto max-w-[330px] text-xs font-normal leading-relaxed text-gray-400 md:text-sm">
          Sign in to continue your AI-powered business journey.
        </p>

      </div>

      {/* =========================
          LOGIN FORM
      ========================= */}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
      >

        {/* EMAIL */}

        <div className="w-full">

          <label
            htmlFor="email"
            className="
              mb-2
              block
              pl-2
              text-xs
              font-semibold
              text-gray-300
              md:text-sm
            "
          >
            Email Address
          </label>

          <div className="relative w-full">

            <Mail
              className="
                pointer-events-none
                absolute
                left-5
                top-1/2
                z-10
                h-5
                w-5
                -translate-y-1/2
                text-[#A855F7]
              "
            />

            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              className="
                box-border
                h-[52px]
                w-full
                rounded-full
                border
                border-purple-500/30
                bg-[#17103C]
                !pl-[58px]
                !pr-[20px]
                text-sm
                text-white
                outline-none
                transition-all
                duration-200
                placeholder:text-gray-500
                focus:border-[#A855F7]
                focus:ring-1
                focus:ring-[#A855F7]
              "
            />

          </div>

        </div>

        {/* PASSWORD */}

        <div className="w-full">

          <label
            htmlFor="password"
            className="
              mb-2
              block
              pl-2
              text-xs
              font-semibold
              text-gray-300
              md:text-sm
            "
          >
            Password
          </label>

          <div className="relative w-full">

            <Lock
              className="
                pointer-events-none
                absolute
                left-5
                top-1/2
                z-10
                h-5
                w-5
                -translate-y-1/2
                text-[#A855F7]
              "
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="
                box-border
                h-[52px]
                w-full
                rounded-full
                border
                border-purple-500/30
                bg-[#17103C]
                !pl-[58px]
                !pr-[58px]
                text-sm
                text-white
                outline-none
                transition-all
                duration-200
                placeholder:text-gray-500
                focus:border-[#A855F7]
                focus:ring-1
                focus:ring-[#A855F7]
              "
            />

            {/* PASSWORD EYE */}

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="
                absolute
                right-3
                top-1/2
                z-20
                flex
                h-10
                w-10
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                text-gray-400
                transition-colors
                hover:text-purple-400
              "
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>

        {/* ERROR */}

        {error && (
          <div
            className="
              -mt-2
              rounded-lg
              border
              border-red-500/20
              bg-red-500/10
              px-4
              py-2.5
              text-center
              text-xs
              font-medium
              text-red-400
            "
          >
            {error}
          </div>
        )}

        {/* REMEMBER / FORGOT */}

        <div
          className="
            mt-[-2px]
            flex
            items-center
            justify-between
            px-1
            text-xs
            md:text-sm
          "
        >

          <label
            className="
              flex
              cursor-pointer
              items-center
              gap-2
              font-medium
              text-gray-300
            "
          >

            <input
              type="checkbox"
              className="
                h-4
                w-4
                cursor-pointer
                rounded
                border-gray-600
                bg-[#17103C]
                accent-[#A855F7]
                focus:ring-0
              "
            />

            Remember me

          </label>

          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className="
              font-medium
              text-[#A855F7]
              transition-colors
              hover:text-purple-300
            "
          >
            Forgot Password?
          </a>

        </div>

        {/* LOGIN */}

        <LoginButton disabled={isLoggingIn}>

          {isLoggingIn ? (
            <span className="flex items-center justify-center gap-2 tracking-[3px]">
              LOGGING IN...
            </span>
          ) : (
            <span className="flex items-center justify-center">
              L O G I N

              <ArrowRight className="ml-2 h-5 w-5" />
            </span>
          )}

        </LoginButton>

      </form>

      {/* =========================
          SOCIAL LOGIN
      ========================= */}

      <Divider text="OR" />

      <SocialButton provider="google" />

      {/* =========================
          FOOTER
      ========================= */}

      <div className="mt-6 text-center text-xs font-normal text-gray-400 md:text-sm">

        Don&apos;t have an account?

        <a
          href="#"
          onClick={(event) => event.preventDefault()}
          className="
            ml-1
            font-semibold
            text-[#A855F7]
            transition-colors
            hover:text-purple-300
          "
        >
          Sign Up
        </a>

      </div>

    </div>
  );
}