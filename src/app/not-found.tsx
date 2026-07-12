"use client";

import Link from "next/link";
import SongsVerseLogo from "@/components/SongsVerseLogo";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <SongsVerseLogo className="w-20 h-20 mb-6 animate-float" />
      <h1 className="text-6xl md:text-8xl font-black text-gradient-indian font-[family-name:var(--font-display)] mb-3">
        404
      </h1>
      <p className="text-white text-lg mb-2">Song not found</p>
      <p className="text-indigo-300/60 text-sm mb-8 max-w-md">
        The page you&apos;re looking for may have been moved, renamed, or never existed in this mix.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full btn-gradient text-white font-bold text-sm shadow-xl hover:scale-105 transition-transform"
      >
        Back to home
      </Link>
    </div>
  );
}
