"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { DynaPuff } from "next/font/google";
const dynapuff = DynaPuff({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  return (
    <div className={`flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[var(--color-green)] via-[var(--color-yellow)] to-[var(--color-pink)] text-[var(--color-teal)] ${dynapuff.className}`}>
      <div className="text-center space-y-6 px-6">
        {/* Header */}
        <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg [text-shadow:_0_2px_4px_rgb(0_0_0_/_0.2)]">
          Welcome to{" "}
          <span className="text-[var(--color-pink)] animate-pulse">
            Mystery Message 💌
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-[var(--color-teal)]/90 font-medium">
          Share your link and receive anonymous messages in style 💫
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-2xl bg-[var(--color-teal)] text-white font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" /> Go to Dashboard
          </Link>

          <Link
            href="/sign-in"
            className="px-6 py-3 rounded-2xl bg-white/30 backdrop-blur-md border border-[var(--color-teal)] text-[var(--color-teal)] font-semibold text-lg shadow-md hover:bg-white/50 hover:scale-105 transition-all duration-300"
          >
            Sign In
          </Link>

          <Link
            href="/sign-up"
            className="px-6 py-3 rounded-2xl bg-[var(--color-pink)] text-white font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
