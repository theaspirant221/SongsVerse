"use client";

import { useParams } from "next/navigation";
import { ARTISTS, SONGS, ALBUMS, formatTime } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause } from "lucide-react";
import MediaCard from "@/components/MediaCard";
import { notFound } from "next/navigation";

export default function ArtistPage() {
  const { id } = useParams<{ id: string }>();
  const artist = ARTISTS.find((a) => a.id === id);
  if (!artist) notFound();

  const { currentSong, isPlaying, playSongs, togglePlay } = usePlayer();
  const artistSongs = SONGS.filter((s) => s.artist === artist.name);
  const artistAlbums = ALBUMS.filter((a) => a.artist === artist.name);

  const isPlayingThis =
    isPlaying && currentSong && currentSong.artist === artist.name;

  const handlePlay = () => {
    if (isPlayingThis) togglePlay();
    else playSongs(artistSongs, 0);
  };

  return (
    <div>
      <div
        className="px-6 pt-20 pb-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(59, 130, 246, 0.35) 0%, rgba(124, 58, 237, 0.2) 40%, rgba(10, 10, 31, 0) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.4), transparent 50%), radial-gradient(circle at 70% 70%, rgba(99, 102, 241, 0.3), transparent 50%)`,
          }}
        />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(165, 180, 252, 0.6) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative flex items-end gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={artist.image}
            alt={artist.name}
            className="w-44 h-44 md:w-56 md:h-56 rounded-full object-cover shadow-2xl ring-4 ring-blue-400/20"
          />
          <div className="flex-1 min-w-0 text-white">
            <p className="text-xs font-bold uppercase tracking-wider mb-2 text-blue-200">
              Verified Artist
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-2 font-[family-name:var(--font-display)]">
              {artist.name}
            </h1>
            <p className="text-sm text-white/80 mb-2">{artist.followers} monthly listeners</p>
            {artist.bio && (
              <p className="text-sm text-indigo-100/70 max-w-md">{artist.bio}</p>
            )}
          </div>
        </div>

        <div className="relative flex items-center gap-4 mt-6">
          <button
            onClick={handlePlay}
            className="w-14 h-14 rounded-full btn-gradient text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform shadow-blue-500/40"
          >
            {isPlayingThis ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </button>
          <button className="px-4 py-2 rounded-full border border-blue-400/30 text-white font-bold text-sm hover:border-blue-400 hover:bg-blue-500/10 hover:scale-105 transition-all">
            Follow
          </button>
        </div>
      </div>

      <div className="px-6 pb-10 min-h-96">
        {/* Popular */}
        {artistSongs.length > 0 && (
          <section className="pt-8">
            <h2 className="text-white text-2xl font-bold mb-4 font-[family-name:var(--font-display)]">
              Popular
            </h2>
            <div className="space-y-1">
              {artistSongs.slice(0, 5).map((s, idx) => {
                const isCurrent = currentSong?.id === s.id;
                return (
                  <div
                    key={s.id}
                    onDoubleClick={() => {
                      if (isCurrent) togglePlay();
                      else playSongs(artistSongs, idx);
                    }}
                    className={`group grid items-center gap-4 px-3 py-2 rounded-xl cursor-pointer transition-colors ${
                      isCurrent
                        ? "bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-transparent"
                        : "hover:bg-white/5"
                    }`}
                    style={{ gridTemplateColumns: "28px 48px 4fr 1fr 40px" }}
                  >
                    <div className="w-7 text-sm text-indigo-300/50 text-center group-hover:hidden">
                      {idx + 1}
                    </div>
                    <button
                      onClick={() => {
                        if (isCurrent) togglePlay();
                        else playSongs(artistSongs, idx);
                      }}
                      className="hidden group-hover:block text-white"
                    >
                      {isCurrent && isPlaying ? (
                        <Pause className="w-4 h-4 fill-current mx-auto" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.cover} alt="" className="w-12 h-12 rounded-lg object-cover shadow-md" />
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold truncate ${
                          isCurrent ? "text-gradient-indian" : "text-white"
                        }`}
                      >
                        {s.title}
                      </p>
                      <p className="text-xs text-indigo-300/60 truncate">{s.album}</p>
                    </div>
                    <span className="text-xs text-indigo-300/50 tabular-nums text-right">
                      {formatTime(s.duration)}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Albums */}
        {artistAlbums.length > 0 && (
          <section className="mt-10">
            <h2 className="text-white text-2xl font-bold mb-4 font-[family-name:var(--font-display)]">
              Discography
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {artistAlbums.map((al) => (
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
    </div>
  );
}
