"use client";

import { Play, Pause, Heart, MoreHorizontal } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime, type Song } from "@/data/songs";
import { useState } from "react";

interface SongRowProps {
  song: Song;
  index: number;
  queue: Song[];
  showAlbum?: boolean;
  showIndex?: boolean;
  compact?: boolean;
}

export default function SongRow({
  song,
  index,
  queue,
  showAlbum = true,
  showIndex = true,
  compact = false,
}: SongRowProps) {
  const { currentSong, isPlaying, playSong, togglePlay, likedIds, toggleLike } = usePlayer();
  const [hovered, setHovered] = useState(false);
  const isCurrent = currentSong?.id === song.id;

  const handlePlay = () => {
    if (isCurrent) togglePlay();
    else playSong(song, queue);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onDoubleClick={handlePlay}
      className={`group/row grid items-center gap-4 px-3 py-2 rounded-xl cursor-pointer transition-colors ${
        isCurrent
          ? "bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-transparent"
          : "hover:bg-white/5"
      }`}
      style={{
        gridTemplateColumns: showAlbum ? "28px 4fr 3fr 80px 32px" : "28px 4fr 80px 32px",
      }}
    >
      {/* Index / play */}
      <div className="w-7 h-7 flex items-center justify-center text-sm">
        {showIndex ? (
          hovered ? (
            <button onClick={handlePlay} className="text-white p-1">
              {isCurrent && isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
          ) : isCurrent && isPlaying ? (
            <EqualizerIcon />
          ) : (
            <span className={`text-sm ${isCurrent ? "text-blue-300" : "text-indigo-300/50 group-hover/row:text-white"}`}>
              {index + 1}
            </span>
          )
        ) : null}
      </div>

      {/* Title + cover */}
      <div className="flex items-center gap-3 min-w-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={song.cover}
          alt=""
          className={`${compact ? "w-10 h-10" : "w-11 h-11"} rounded-lg object-cover shrink-0 shadow-md`}
        />
        <div className="min-w-0">
          <p
            className={`text-sm font-semibold truncate ${
              isCurrent ? "text-gradient-indian" : "text-white"
            }`}
          >
            {song.title}
          </p>
          <p className="text-xs text-indigo-300/60 truncate hover:text-white hover:underline cursor-pointer">
            {song.artist}
          </p>
        </div>
      </div>

      {/* Album */}
      {showAlbum && (
        <div className="hidden md:block min-w-0">
          <p className="text-sm text-indigo-300/70 truncate hover:text-white hover:underline cursor-pointer">
            {song.album}
          </p>
          <p className="text-[11px] text-indigo-300/40 truncate">{song.artist}</p>
        </div>
      )}

      {/* Duration / like */}
      <div className="flex items-center justify-end gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(song.id);
          }}
          className={`transition-all ${
            likedIds.has(song.id)
              ? "text-blue-400 opacity-100"
              : "text-indigo-300/60 opacity-0 group-hover/row:opacity-100 hover:text-white"
          }`}
        >
          <Heart
            className={`w-4 h-4 ${likedIds.has(song.id) ? "fill-blue-400 drop-shadow-[0_0_6px_rgba(59,130,246,0.6)]" : ""}`}
          />
        </button>
        <span className="text-xs text-indigo-300/50 tabular-nums text-right w-10">
          {formatTime(song.duration)}
        </span>
      </div>

      <button className="text-indigo-300/60 opacity-0 group-hover/row:opacity-100 hover:text-white transition">
        <MoreHorizontal className="w-4 h-4" />
      </button>
    </div>
  );
}

function EqualizerIcon() {
  return (
    <div className="flex items-end gap-0.5 h-4">
      <span className="w-0.5 bg-blue-400 rounded-full animate-eq1" style={{ height: "60%" }} />
      <span className="w-0.5 bg-indigo-400 rounded-full animate-eq2" style={{ height: "100%" }} />
      <span className="w-0.5 bg-purple-700 rounded-full animate-eq3" style={{ height: "40%" }} />
    </div>
  );
}
