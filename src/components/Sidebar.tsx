"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Library, Heart, Sparkles, Radio, Mic2, Disc3, Plus } from "lucide-react";
import { PLAYLISTS } from "@/data/songs";
import SongsVerseLogo from "./SongsVerseLogo";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/search", icon: Compass, label: "Discover" },
  { href: "/library", icon: Library, label: "Library" },
];

const exploreItems = [
  { icon: Radio, label: "Radio Stations" },
  { icon: Mic2, label: "Devotional" },
  { icon: Disc3, label: "New Releases" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 p-3 gap-3 text-indigo-100/70">
      {/* Brand card */}
      <div className="glass rounded-2xl p-4">
        <Link href="/" className="flex items-center gap-3">
          <SongsVerseLogo className="w-10 h-10 animate-float" />
          <div>
            <span className="text-white font-bold text-xl tracking-tight leading-none block font-[family-name:var(--font-display)]">
              Songs<span className="text-gradient-indian">Verse</span>
            </span>
            <span className="text-[11px] text-indigo-300/70">
              Indian Music
            </span>
          </div>
        </Link>
      </div>

      {/* Primary nav */}
      <div className="glass rounded-2xl p-2">
        <nav className="flex flex-col gap-1">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  active
                    ? "bg-white/10 text-white shadow-lg shadow-blue-500/10"
                    : "hover:bg-white/5 hover:text-white"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-gradient-to-b from-blue-400 via-indigo-400 to-purple-700" />
                )}
                <Icon
                  className={`w-5 h-5 ${active ? "text-blue-400" : ""}`}
                  strokeWidth={active ? 2.5 : 2}
                />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="h-px bg-white/5 my-2 mx-2" />

        <div className="px-3 py-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-300/50 font-semibold mb-2">
            Explore
          </p>
          {exploreItems.map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="w-full flex items-center gap-3 px-1 py-2 rounded-lg text-sm hover:text-white transition-colors text-left"
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Playlists card */}
      <div className="glass rounded-2xl flex-1 flex flex-col min-h-0 p-3">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2 font-bold text-sm text-white">
            <Sparkles className="w-4 h-4 text-blue-300" />
            Your Mixes
          </div>
          <button className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <Link
          href="/liked"
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-700 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white font-medium truncate">Liked Songs</p>
            <p className="text-[11px] text-indigo-300/60">Your favorite tracks</p>
          </div>
        </Link>

        <div className="mt-2 flex-1 overflow-y-auto custom-scroll pr-1">
          {PLAYLISTS.map((pl) => (
            <Link
              key={pl.id}
              href={`/playlist/${pl.id}`}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pl.cover}
                alt={pl.title}
                className="w-10 h-10 rounded-lg object-cover shrink-0 group-hover:shadow-lg transition-shadow"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/90 font-medium truncate group-hover:text-white">
                  {pl.title}
                </p>
                <p className="text-[11px] text-indigo-300/60 truncate">Curated mix</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
