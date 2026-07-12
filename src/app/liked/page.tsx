"use client";

import { usePlayer } from "@/context/PlayerContext";
import HeroHeader from "@/components/HeroHeader";
import SongRow from "@/components/SongRow";
import { SONGS, formatTime } from "@/data/songs";
import { Clock } from "lucide-react";

export default function LikedSongsPage() {
  const { likedIds } = usePlayer();
  const songs = SONGS.filter((s) => likedIds.has(s.id));
  const totalDuration = songs.reduce((sum, s) => sum + s.duration, 0);

  return (
    <div>
      <HeroHeader
        type="Liked Songs"
        title="Liked Songs"
        description="Your favorite vintage Indian tracks, all in one place."
        cover="https://picsum.photos/seed/liked-songs/400/400"
        owner="You"
        totalSongs={songs.length}
        totalDuration={totalDuration}
        gradient="from-blue-700/60 via-purple-700/30 to-indigo-600/10"
        songIds={songs.map((s) => s.id)}
        allSongs={songs}
      />

      <div className="px-6 pb-10 min-h-96">
        {songs.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-white text-2xl font-bold mb-2">Songs you like will appear here</h3>
            <p className="text-indigo-300/60">
              Save songs by tapping the heart icon on any track.
            </p>
          </div>
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}
