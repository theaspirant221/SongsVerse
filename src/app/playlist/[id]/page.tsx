"use client";

import { useParams } from "next/navigation";
import { PLAYLISTS, getSongsByIds, formatTime } from "@/data/songs";
import HeroHeader from "@/components/HeroHeader";
import SongRow from "@/components/SongRow";
import { Clock } from "lucide-react";
import { notFound } from "next/navigation";

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const playlist = PLAYLISTS.find((p) => p.id === id);
  if (!playlist) notFound();

  const songs = getSongsByIds(playlist.songIds);
  const totalDuration = songs.reduce((sum, s) => sum + s.duration, 0);

  return (
    <div>
      <HeroHeader
        type="Playlist"
        title={playlist.title}
        description={playlist.description}
        cover={playlist.cover}
        owner={playlist.owner}
        totalSongs={songs.length}
        totalDuration={totalDuration}
        gradient={playlist.gradient}
        songIds={playlist.songIds}
        allSongs={songs}
      />

      <div className="px-6 pb-10 min-h-96">
        <div className="flex items-center gap-4 px-3 py-2 border-b border-white/10 text-indigo-300/60 text-xs font-medium uppercase tracking-wider">
          <div className="w-7 text-center">#</div>
          <div className="flex-1">Title</div>
          <div className="hidden md:block w-1/3">Album</div>
          <div>
            <Clock className="w-4 h-4" />
          </div>
          <div className="w-8" />
        </div>

        <div className="mt-2">
          {songs.map((s, idx) => (
            <SongRow key={s.id} song={s} index={idx} queue={songs} />
          ))}
        </div>

        <p className="text-xs text-indigo-300/50 mt-8 text-center">
          Total runtime • {formatTime(totalDuration)}
        </p>
      </div>
    </div>
  );
}
