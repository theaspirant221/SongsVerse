"use client";

import { Suspense } from "react";
import MediaCard from "@/components/MediaCard";
import { PLAYLISTS, SONGS, ARTISTS, ALBUMS, GENRES, formatTime } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayer();

  const query = q.trim().toLowerCase();
  const results = query
    ? {
        songs: SONGS.filter(
          (s) =>
            s.title.toLowerCase().includes(query) ||
            s.artist.toLowerCase().includes(query) ||
            s.album.toLowerCase().includes(query)
        ),
        artists: ARTISTS.filter(
          (a) => a.name.toLowerCase().includes(query)
        ),
        playlists: PLAYLISTS.filter(
          (p) => p.title.toLowerCase().includes(query)
        ),
        albums: ALBUMS.filter(
          (a) =>
            a.title.toLowerCase().includes(query) ||
            a.composer.toLowerCase().includes(query) ||
            a.artist.toLowerCase().includes(query)
        ),
      }
    : null;

  const topSong = results?.songs[0] || null;

  return (
    <div className="px-6 pb-10">
      {!query && (
        <>
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Browse all
            </p>
            <h2 className="text-white text-2xl font-bold font-[family-name:var(--font-display)]">
              Explore Indian music by genre
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {GENRES.map((g) => (
              <Link
                key={g.name}
                href={`/search?q=${encodeURIComponent(g.name)}`}
                className="relative h-44 rounded-2xl overflow-hidden p-5 cursor-pointer hover:scale-[1.02] transition-transform border border-white/10"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${getGenreGradient(g.name)})`,
                  }}
                />
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(165, 180, 252, 0.6) 1px, transparent 0)",
                    backgroundSize: "18px 18px",
                  }}
                />
                <h3 className="relative text-white font-bold text-xl font-[family-name:var(--font-display)] drop-shadow-lg">
                  {g.name}
                </h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.cover}
                  alt=""
                  className="absolute -right-2 -bottom-2 w-24 h-24 rounded-xl rotate-12 object-cover shadow-2xl"
                />
              </Link>
            ))}
          </div>
        </>
      )}

      {query && results && (
        <div>
          <h2 className="text-white text-2xl font-bold mb-1 font-[family-name:var(--font-display)]">
            Results for &quot;{q}&quot;
          </h2>
          <p className="text-indigo-300/60 text-sm mb-6">
            Search results
          </p>

          {results.songs.length +
            results.artists.length +
            results.playlists.length +
            results.albums.length ===
            0 && (
            <div className="text-center py-20">
              <h3 className="text-white text-2xl font-bold mb-2">No results found</h3>
              <p className="text-indigo-300/60">Try different keywords.</p>
            </div>
          )}

          {topSong && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div>
                <h3 className="text-white font-bold text-xl mb-4 font-[family-name:var(--font-display)]">
                  Top result
                </h3>
                <div className="bg-white/5 hover:bg-white/10 transition-colors p-5 rounded-2xl group border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={topSong.cover}
                    alt=""
                    className="w-24 h-24 rounded-xl mb-4 object-cover shadow-xl"
                  />
                  <h4 className="text-white text-2xl font-bold truncate font-[family-name:var(--font-display)]">
                    {topSong.title}
                  </h4>
                  <p className="text-sm text-indigo-300/60 flex items-center gap-2 mt-1">
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-[10px] font-bold text-blue-300">
                      Song
                    </span>
                    {topSong.artist}
                  </p>
                  <button
                    onClick={() => {
                      if (currentSong?.id === topSong.id) togglePlay();
                      else playSong(topSong, SONGS);
                    }}
                    className="mt-4 w-12 h-12 rounded-full btn-gradient text-white flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-105"
                  >
                    {currentSong?.id === topSong.id && isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-2">
                <h3 className="text-white font-bold text-xl mb-4 font-[family-name:var(--font-display)]">
                  Songs
                </h3>
                <div className="bg-white/5 rounded-2xl p-2 border border-white/10">
                  {results.songs.slice(0, 4).map((s) => {
                    const isCurrent = currentSong?.id === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => {
                          if (isCurrent) togglePlay();
                          else playSong(s, SONGS);
                        }}
                        className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 text-left group"
                      >
                        <div className="relative w-10 h-10 shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={s.cover} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-opacity">
                            {isCurrent && isPlaying ? (
                              <Pause className="w-4 h-4 text-white fill-white" />
                            ) : (
                              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                            )}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-semibold truncate ${
                              isCurrent ? "text-gradient-indian" : "text-white"
                            }`}
                          >
                            {s.title}
                          </p>
                          <p className="text-xs text-indigo-300/60 truncate">{s.artist}</p>
                        </div>
                        <span className="text-xs text-indigo-300/50 tabular-nums">
                          {formatTime(s.duration)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {results.artists.length > 0 && (
            <section className="mt-8">
              <h3 className="text-white font-bold text-xl mb-4 font-[family-name:var(--font-display)]">
                Artists
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.artists.map((a) => (
                  <Link
                    key={a.id}
                    href={`/artist/${a.id}`}
                    className="bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-4 text-center border border-white/10"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={a.image}
                      alt=""
                      className="w-full aspect-square rounded-full object-cover mb-3"
                    />
                    <p className="text-white font-bold text-sm truncate">{a.name}</p>
                    <p className="text-[11px] text-indigo-300/50 mt-0.5">Artist</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.playlists.length > 0 && (
            <section className="mt-8">
              <h3 className="text-white font-bold text-xl mb-4 font-[family-name:var(--font-display)]">
                Playlists
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.playlists.map((p) => (
                  <MediaCard
                    key={p.id}
                    id={p.id}
                    title={p.title}
                    subtitle={p.description}
                    cover={p.cover}
                    href={`/playlist/${p.id}`}
                    songIds={p.songIds}
                  />
                ))}
              </div>
            </section>
          )}

          {results.albums.length > 0 && (
            <section className="mt-8">
              <h3 className="text-white font-bold text-xl mb-4 font-[family-name:var(--font-display)]">
                Albums
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.albums.map((al) => (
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
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-6 text-indigo-300/60">Loading...</div>}>
      <SearchContent />
    </Suspense>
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
