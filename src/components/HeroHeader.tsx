"use client";

import { Play, Pause, Heart, MoreHorizontal, Shuffle, ListPlus, Download } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";

interface HeroHeaderProps {
  type: "Playlist" | "Album" | "Artist" | "Liked Songs";
  title: string;
  subtitle?: string;
  description?: string;
  cover: string;
  owner?: string;
  totalSongs: number;
  totalDuration: number;
  gradient?: string;
  songIds: string[];
  allSongs: any[];
}

export default function HeroHeader({
  type,
  title,
  subtitle,
  description,
  cover,
  owner,
  totalSongs,
  totalDuration,
  gradient,
  songIds,
  allSongs,
}: HeroHeaderProps) {
  const { playSongs, currentSong, isPlaying, togglePlay, isShuffled, toggleShuffle, addToQueue, setIsQueueOpen } =
    usePlayer();

  const currentId = currentSong?.id;
  const isThisPlaying =
    isPlaying && currentId && songIds.includes(currentId);

  const handlePlay = () => {
    if (isThisPlaying) {
      togglePlay();
    } else {
      playSongs(allSongs, 0);
    }
  };

  const hours = Math.floor(totalDuration / 3600);
  const mins = Math.floor((totalDuration % 3600) / 60);
  const durationStr =
    hours > 0 ? `${hours} hr ${mins} min` : `${mins} min`;

  return (
    <div
      className={`px-6 pt-12 pb-8 relative overflow-hidden ${
        gradient
          ? `bg-gradient-to-b ${gradient}`
          : "bg-gradient-to-b from-blue-900/40 to-transparent"
      }`}
    >
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/20 blur-3xl rounded-full pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-end gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt={title}
          className={`w-40 h-40 md:w-52 md:h-52 shadow-2xl object-cover shrink-0 ${
            type === "Artist" ? "rounded-full" : "rounded-2xl"
          }`}
        />
        <div className="flex-1 min-w-0 text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/10 backdrop-blur">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-700" />
              {type}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-2 font-[family-name:var(--font-display)] leading-[0.95] break-words">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-white/70 mb-2 max-w-xl line-clamp-2">{description}</p>
          )}
          {subtitle && <p className="text-sm mb-2 text-white/90">{subtitle}</p>}
          <div className="flex flex-wrap items-center gap-2 text-sm text-white/80">
            {owner && (
              <>
                <span className="font-bold text-white">{owner}</span>
                <span className="opacity-40">•</span>
              </>
            )}
            <span>{totalSongs} songs</span>
            <span className="opacity-60">•</span>
            <span className="opacity-80">{durationStr}</span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="relative flex items-center gap-3 mt-6">
        <button
          onClick={handlePlay}
          className="w-14 h-14 rounded-full btn-gradient text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform shadow-blue-500/40"
        >
          {isThisPlaying ? (
            <Pause className="w-6 h-6 fill-current" />
          ) : (
            <Play className="w-6 h-6 fill-current ml-0.5" />
          )}
        </button>
        <button
          onClick={() => {
            toggleShuffle();
            if (!isThisPlaying) playSongs(allSongs, 0);
          }}
          className={`p-3 rounded-full transition-all ${
            isShuffled
              ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
              : "bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10"
          }`}
          title="Shuffle"
        >
          <Shuffle className="w-5 h-5" />
        </button>
        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors border border-white/10">
          <Heart className="w-5 h-5" />
        </button>
        <button
          onClick={() => {
            allSongs.forEach((s) => addToQueue(s));
            setIsQueueOpen(true);
          }}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors border border-white/10"
          title="Add to queue"
        >
          <ListPlus className="w-5 h-5" />
        </button>
        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors border border-white/10">
          <Download className="w-5 h-5" />
        </button>
        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors border border-white/10">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
