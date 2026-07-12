"use client";

import { useState } from "react";
import { PLAYLISTS, ALBUMS, ARTISTS, SONGS } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";
import Link from "next/link";
import { Play, List, Grid3x3 } from "lucide-react";
import MediaCard from "@/components/MediaCard";

type ViewMode = "grid" | "list";
type Filter = "All" | "Playlists" | "Artists" | "Albums";

export default function LibraryPage() {
  const [view, setView] = useState<ViewMode>("grid");
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const { playSongs } = usePlayer();

  const items: {
    type: "Playlist" | "Artist" | "Album";
    id: string;
    title: string;
    subtitle: string;
    cover: string;
    href: string;
    songIds?: string[];
    round?: boolean;
  }[] = [
    ...PLAYLISTS.map((p) => ({
      type: "Playlist" as const,
      id: p.id,
      title: p.title,
      subtitle: `Playlist • ${p.owner}`,
      cover: p.cover,
      href: `/playlist/${p.id}`,
      songIds: p.songIds,
    })),
    ...ALBUMS.map((a) => ({
      type: "Album" as const,
      id: a.id,
      title: a.title,
      subtitle: `Album • ${a.composer}`,
      cover: a.cover,
      href: `/album/${a.id}`,
      songIds: a.songIds,
    })),
    ...ARTISTS.map((a) => ({
      type: "Artist" as const,
      id: a.id,
      title: a.name,
      subtitle: `Artist • ${a.followers} listeners`,
      cover: a.image,
      href: `/artist/${a.id}`,
      round: true,
    })),
  ];

  const filterMap: Record<Exclude<Filter, "All">, "Playlist" | "Artist" | "Album"> = {
    Playlists: "Playlist",
    Artists: "Artist",
    Albums: "Album",
  };

  const filtered = items.filter((i) => {
    if (filter !== "All" && i.type !== filterMap[filter]) return false;
    if (search && !i.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="px-6 pb-10">
      <div className="sticky top-0 z-10 glass-strong mx-0 py-4 px-6 rounded-b-2xl">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/60 mb-1">
              Your library
            </p>
          </div>
          {(["All", "Playlists", "Artists", "Albums"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                filter === f
                  ? "btn-gradient text-white shadow-lg shadow-blue-500/30"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {f}
            </button>
          ))}
          <div className="flex-1" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search in library"
            className="px-4 py-1.5 rounded-full bg-white/10 text-white text-sm placeholder:text-indigo-300/50 focus:outline-none focus:ring-1 focus:ring-blue-400/40 w-64 border border-white/10"
          />
          <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 border border-white/10">
            <button
              onClick={() => setView("grid")}
              className={`p-1.5 rounded-full transition-colors ${
                view === "grid" ? "bg-white/20 text-white" : "text-indigo-300/60 hover:text-white"
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-1.5 rounded-full transition-colors ${
                view === "list" ? "bg-white/20 text-white" : "text-indigo-300/60 hover:text-white"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4">
          {filtered.map((i) => (
            <MediaCard
              key={`${i.type}-${i.id}`}
              id={i.id}
              title={i.title}
              subtitle={i.subtitle}
              cover={i.cover}
              href={i.href}
              songIds={i.songIds}
              roundCover={i.round}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4">
          {filtered.map((i) => {
            const songs = i.songIds
              ? i.songIds.map((id) => SONGS.find((s) => s.id === id)!).filter(Boolean)
              : [];
            return (
              <div
                key={`${i.type}-${i.id}`}
                className="flex items-center gap-4 p-2 rounded-xl hover:bg-white/5 group"
              >
                <div className="relative w-14 h-14 shrink-0">
                  <Link href={i.href}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={i.cover}
                      alt=""
                      className={`w-14 h-14 object-cover ${
                        i.round ? "rounded-full" : "rounded-lg"
                      }`}
                    />
                  </Link>
                  {songs.length > 0 && (
                    <button
                      onClick={() => playSongs(songs, 0)}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity"
                    >
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </button>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={i.href} className="text-white font-medium hover:text-blue-300 block truncate">
                    {i.title}
                  </Link>
                  <p className="text-xs text-indigo-300/60 truncate">{i.subtitle}</p>
                </div>
                <span className="text-xs text-indigo-300/50 shrink-0">{i.type}</span>
              </div>
            );
          })}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <h3 className="text-white text-2xl font-bold mb-2 font-[family-name:var(--font-display)]">
            Nothing found
          </h3>
          <p className="text-indigo-300/60">
            Try adjusting your filters or search for something new.
          </p>
        </div>
      )}
    </div>
  );
}
