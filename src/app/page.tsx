"use client";

import MediaCard from "@/components/MediaCard";
import { PLAYLISTS, ALBUMS, ARTISTS, GENRES, SONGS } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";
import { Play } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const { playSongs } = usePlayer();

  const featuredPlaylist = PLAYLISTS[0];
  const hours = new Date().getHours();
  const greeting =
    hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";

  const quickPicks = [
    SONGS[0],
    SONGS[1],
    SONGS[6],
    SONGS[3],
    SONGS[16],
    SONGS[10],
  ];

  return (
    <div className="pb-10">
      {/* Hero Greeting */}
      <section className="px-6 pt-2 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Your music • daily mix
            </p>
            <h1 className="text-white text-3xl md:text-4xl font-black font-[family-name:var(--font-display)] tracking-tight">
              {greeting}, <span className="text-gradient-indian">let&apos;s listen</span>
            </h1>
            <p className="text-indigo-300/70 text-sm mt-1">
              Let&apos;s listen to something beautiful today
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-indigo-300/60 glass rounded-full px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Live recommendations
          </div>
        </div>

        {/* Quick picks bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {quickPicks.map((song) => (
            <button
              key={song.id}
              onClick={() => playSongs(SONGS, SONGS.findIndex((s) => s.id === song.id))}
              className="group flex items-center gap-3 glass rounded-xl overflow-hidden transition-all hover:bg-white/10 hover:border-blue-400/20 pr-4 text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={song.cover} alt="" className="w-14 h-14 object-cover shrink-0" />
              <span className="flex-1 px-2 text-left text-white font-semibold text-sm truncate">
                {song.title}
                <span className="block text-indigo-300/60 font-normal text-xs mt-0.5">
                  {song.artist}
                </span>
              </span>
              <div className="w-9 h-9 rounded-full btn-gradient text-white flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured bento hero */}
      <section className="px-6 mb-10">
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-10 min-h-[280px] flex flex-col md:flex-row items-end justify-between gap-6 border border-white/10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(99, 102, 241, 0.2) 50%, rgba(124, 58, 237, 0.25) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `url(${featuredPlaylist.cover})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(40px) saturate(1.3)",
            }}
          />
          {/* Decorative dot pattern */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(165, 180, 252, 0.6) 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="relative z-10 flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur text-[10px] font-bold uppercase tracking-widest text-white">
                Featured
              </span>
              <span className="text-xs text-white/70">Editor&apos;s pick of the week</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white font-[family-name:var(--font-display)] leading-[0.95] mb-1">
              {featuredPlaylist.title}
            </h2>
            <p className="text-white/80 max-w-md mb-4">{featuredPlaylist.description}</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  playSongs(
                    featuredPlaylist.songIds
                      .map((id) => SONGS.find((s) => s.id === id)!)
                      .filter(Boolean),
                    0
                  )
                }
                className="px-6 py-3 rounded-full btn-gradient text-white font-bold text-sm shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
                Play now
              </button>
              <Link
                href={`/playlist/${featuredPlaylist.id}`}
                className="px-6 py-3 rounded-full glass text-white font-bold text-sm hover:bg-white/10 transition-colors"
              >
                View playlist
              </Link>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featuredPlaylist.cover}
            alt=""
            className="relative z-10 w-44 h-44 md:w-52 md:h-52 rounded-2xl object-cover shadow-2xl animate-float"
          />
        </div>
      </section>

      {/* Made for you - feature cards */}
      <section className="px-6 mt-4">
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Curated for you
            </p>
            <h2 className="text-white text-2xl font-bold font-[family-name:var(--font-display)] tracking-tight">
              Made for your mood
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLAYLISTS.slice(0, 3).map((pl) => (
            <MediaCard
              key={pl.id}
              id={pl.id}
              title={pl.title}
              subtitle={pl.description}
              cover={pl.cover}
              href={`/playlist/${pl.id}`}
              songIds={pl.songIds}
              variant="feature"
            />
          ))}
        </div>
      </section>

      {/* Trending albums */}
      <section className="px-6 mt-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Classic albums • timeless collections
            </p>
            <h2 className="text-white text-2xl font-bold font-[family-name:var(--font-display)] tracking-tight">
              Vintage film soundtracks
            </h2>
          </div>
          <Link
            href="/library?filter=Albums"
            className="text-xs font-bold text-blue-300 hover:text-blue-200 uppercase tracking-wider"
          >
            See all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {ALBUMS.slice(0, 6).map((al) => (
            <MediaCard
              key={al.id}
              id={al.id}
              title={al.title}
              subtitle={`${al.year} • ${al.composer}`}
              cover={al.cover}
              href={`/album/${al.id}`}
              songIds={al.songIds}
            />
          ))}
        </div>
      </section>

      {/* Artists row */}
      <section className="px-6 mt-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Voices you&apos;ll love
            </p>
            <h2 className="text-white text-2xl font-bold font-[family-name:var(--font-display)] tracking-tight">
              Indian artists to follow
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {ARTISTS.slice(0, 6).map((a) => (
            <MediaCard
              key={a.id}
              id={a.id}
              title={a.name}
              subtitle={`${a.followers} listeners`}
              cover={a.image}
              href={`/artist/${a.id}`}
              roundCover
            />
          ))}
        </div>
      </section>

      {/* Genres */}
      <section className="px-6 mt-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Pick a vibe
            </p>
            <h2 className="text-white text-2xl font-bold font-[family-name:var(--font-display)] tracking-tight">
              Browse by mood
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {GENRES.map((g) => (
            <Link
              key={g.name}
              href={`/search?q=${encodeURIComponent(g.name)}`}
              className={`group relative h-32 rounded-2xl overflow-hidden p-5 text-left hover:scale-[1.02] transition-transform border border-white/10`}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${getGenreGradient(g.name)})`,
                }}
              />
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(165, 180, 252, 0.6) 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
              />
              <h3 className="relative text-white font-bold text-2xl font-[family-name:var(--font-display)] drop-shadow-lg">
                {g.name}
              </h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.cover}
                alt=""
                className="absolute -right-4 -bottom-4 w-24 h-24 rounded-xl -rotate-12 object-cover shadow-2xl group-hover:-rotate-6 transition-transform"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Footer note */}
      <section className="px-6 mt-12 mb-4">
        <div className="glass rounded-2xl p-6 text-center">
          <p className="text-white font-bold text-lg font-[family-name:var(--font-display)]">
            Songs<span className="text-gradient-indian">Verse</span>
          </p>
          <p className="text-indigo-300/60 text-sm mt-2 max-w-md mx-auto">
            Real vintage Indian music from the golden era
          </p>
          <p className="text-indigo-300/40 text-xs mt-2 max-w-md mx-auto">
            Audio sourced from public domain recordings on archive.org. No copyrighted material.
          </p>
        </div>
      </section>
    </div>
  );
}

function getGenreGradient(name: string): string {
  const map: Record<string, string> = {
    Bollywood: "rgba(59, 130, 246, 0.4), rgba(99, 102, 241, 0.3)",
    Punjabi: "rgba(37, 99, 235, 0.4), rgba(79, 70, 229, 0.3)",
    Sufi: "rgba(6, 182, 212, 0.4), rgba(59, 130, 246, 0.3)",
    Ghazal: "rgba(124, 58, 237, 0.4), rgba(109, 40, 217, 0.3)",
    Indie: "rgba(139, 92, 246, 0.4), rgba(168, 85, 247, 0.3)",
    Devotional: "rgba(37, 99, 235, 0.4), rgba(99, 102, 241, 0.3)",
    Folk: "rgba(6, 182, 212, 0.4), rgba(59, 130, 246, 0.3)",
    Classical: "rgba(30, 64, 175, 0.4), rgba(6, 182, 212, 0.3)",
  };
  return map[name] || "rgba(59, 130, 246, 0.4), rgba(124, 58, 237, 0.3)";
}
