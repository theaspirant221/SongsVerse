"use client";

import { ChevronLeft, ChevronRight, Search as SearchIcon, Bell } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { SONGS, PLAYLISTS } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";
import SongsVerseLogo from "./SongsVerseLogo";

function SearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const isSearch = pathname === "/search";
  const [q, setQ] = useState("");
  const [showResults, setShowResults] = useState(false);
  const { playSong } = usePlayer();

  useEffect(() => {
    if (isSearch && typeof window !== "undefined") {
      const url = new URL(window.location.href);
      setQ(url.searchParams.get("q") || "");
    }
  }, [isSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      setShowResults(false);
    }
  };

  const results = q.trim()
    ? {
        songs: SONGS.filter(
          (s) =>
            s.title.toLowerCase().includes(q.toLowerCase()) ||
            s.artist.toLowerCase().includes(q.toLowerCase()) ||
            s.album.toLowerCase().includes(q.toLowerCase())
        ).slice(0, 3),
        playlists: PLAYLISTS.filter((p) => p.title.toLowerCase().includes(q.toLowerCase())).slice(
          0,
          2
        ),
      }
    : null;

  const hasResults =
    results && results.songs.length + results.playlists.length > 0;

  return (
    <form onSubmit={handleSubmit} className="relative ml-2 w-full max-w-md">
      <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-300/60" />
      <input
        type="text"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => setShowResults(true)}
        onBlur={() => setTimeout(() => setShowResults(false), 200)}
        placeholder="Search Bollywood, artists, moods..."
        className="w-full pl-11 pr-4 py-2.5 rounded-full glass text-white text-sm placeholder:text-indigo-300/50 focus:outline-none focus:border-blue-400/40 focus:bg-white/[0.07] transition-all"
      />
      {showResults && results && hasResults && !isSearch && (
        <div className="absolute top-full mt-2 left-0 right-0 glass-strong rounded-2xl shadow-2xl p-2 max-h-[70vh] overflow-y-auto z-50">
          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300/60 px-3 py-2">
            Quick play
          </p>
          {results.songs.map((s) => (
            <button
              key={s.id}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                playSong(s, SONGS);
                setShowResults(false);
              }}
              className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 text-left transition-colors"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.cover} alt="" className="w-10 h-10 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="text-sm text-white truncate">{s.title}</p>
                <p className="text-xs text-indigo-300/60 truncate">Song • {s.artist}</p>
              </div>
            </button>
          ))}
          <button
            type="submit"
            onMouseDown={(e) => {
              e.preventDefault();
              router.push(`/search?q=${encodeURIComponent(q.trim())}`);
              setShowResults(false);
            }}
            className="w-full mt-1 p-2.5 rounded-xl btn-gradient text-white text-sm font-semibold text-left flex items-center justify-between"
          >
            <span>See all results for &quot;{q}&quot;</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </form>
  );
}

export default function TopBar() {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4">
      <div className="flex items-center gap-2">
        <div className="flex md:hidden items-center gap-2 mr-2">
          <SongsVerseLogo className="w-8 h-8" />
        </div>
        <button
          onClick={() => router.back()}
          className="p-2 rounded-full glass hover:bg-white/10 text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => router.forward()}
          className="p-2 rounded-full glass hover:bg-white/10 text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <Suspense fallback={null}>
          <SearchInput />
        </Suspense>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm font-semibold hover:bg-white/10 transition-all">
          <Bell className="w-4 h-4" />
          <span className="hidden lg:inline">Go Premium</span>
        </button>
        <button className="w-9 h-9 rounded-full btn-gradient flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/30">
          S
        </button>
      </div>
    </div>
  );
}
