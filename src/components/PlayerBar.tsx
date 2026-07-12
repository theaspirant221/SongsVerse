"use client";

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  Volume1,
  VolumeX,
  Heart,
  ListMusic,
  ListEnd,
  Share2,
} from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/data/songs";
import { useState } from "react";

export default function PlayerBar() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    next,
    prev,
    isShuffled,
    toggleShuffle,
    repeatMode,
    cycleRepeat,
    currentTime,
    duration,
    progress,
    seek,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    likedIds,
    toggleLike,
    setIsQueueOpen,
    isQueueOpen,
  } = usePlayer();

  const [hoverProgress, setHoverProgress] = useState<number | null>(null);

  const VolIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className="px-3 pb-3 z-30">
      <div className="glass-strong rounded-3xl px-4 py-2.5 flex items-center gap-4 shadow-2xl shadow-blue-900/20">
        {/* Left: Now playing */}
        <div className="flex items-center gap-3 w-[28%] min-w-0">
          {currentSong ? (
            <>
              <div className="relative shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentSong.cover}
                  alt={currentSong.title}
                  className={`w-12 h-12 rounded-xl object-cover shadow-lg ${
                    isPlaying ? "playing-ring" : ""
                  }`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate leading-tight">
                  {currentSong.title}
                </p>
                <p className="text-[11px] text-indigo-300/50 truncate leading-tight">
                  {currentSong.artist}
                </p>
              </div>
              <button
                onClick={() => toggleLike(currentSong.id)}
                className="shrink-0 text-indigo-300/60 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
                title="Like"
              >
                <Heart
                  className={`w-4 h-4 ${
                    likedIds.has(currentSong.id)
                      ? "text-blue-400 fill-blue-400 drop-shadow-[0_0_6px_rgba(59,130,246,0.6)]"
                      : ""
                  }`}
                />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3 text-indigo-300/60 text-sm">
              <div className="w-12 h-12 rounded-xl bg-white/5 shrink-0 flex items-center justify-center">
                <ListEnd className="w-5 h-5" />
              </div>
              <span className="truncate">Pick a song to start listening</span>
            </div>
          )}
        </div>

        {/* Center: Controls */}
        <div className="flex flex-col items-center gap-1.5 flex-1 max-w-2xl">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleShuffle}
              className={`p-2 rounded-xl transition-all ${
                isShuffled
                  ? "text-blue-300 bg-blue-500/15"
                  : "text-indigo-300/60 hover:text-white hover:bg-white/5"
              }`}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <button
              onClick={prev}
              className="p-2 rounded-xl text-indigo-200/80 hover:text-white hover:bg-white/5 transition-colors"
              title="Previous"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-full btn-gradient text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-blue-500/30"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
            <button
              onClick={next}
              className="p-2 rounded-xl text-indigo-200/80 hover:text-white hover:bg-white/5 transition-colors"
              title="Next"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
            <button
              onClick={cycleRepeat}
              className={`p-2 rounded-xl transition-all relative ${
                repeatMode !== "off"
                  ? "text-indigo-300 bg-indigo-500/15"
                  : "text-indigo-300/60 hover:text-white hover:bg-white/5"
              }`}
              title={`Repeat: ${repeatMode}`}
            >
              {repeatMode === "one" ? (
                <Repeat1 className="w-4 h-4" strokeWidth={2.5} />
              ) : (
                <Repeat className="w-4 h-4" strokeWidth={repeatMode !== "off" ? 2.5 : 2} />
              )}
            </button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-3 w-full group">
            <span className="text-[11px] text-indigo-300/60 tabular-nums w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <div
              className="flex-1 h-1.5 rounded-full bg-white/10 relative cursor-pointer overflow-hidden"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                seek((e.clientX - rect.left) / rect.width);
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setHoverProgress((e.clientX - rect.left) / rect.width);
              }}
              onMouseLeave={() => setHoverProgress(null)}
            >
              {hoverProgress !== null && (
                <div
                  className="absolute top-0 left-0 h-full bg-white/15 rounded-full pointer-events-none"
                  style={{ width: `${hoverProgress * 100}%` }}
                />
              )}
              <div
                className="h-full rounded-full relative transition-[width] duration-150"
                style={{
                  width: `${progress * 100}%`,
                  background:
                    "linear-gradient(90deg, #3b82f6 0%, #6366f1 50%, #7c3aed 100%)",
                }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
              </div>
            </div>
            <span className="text-[11px] text-indigo-300/60 tabular-nums w-10">
              {formatTime(duration || currentSong?.duration || 0)}
            </span>
          </div>
        </div>

        {/* Right: Volume / extras */}
        <div className="hidden md:flex items-center gap-1 w-[28%] justify-end">
          <button
            className="p-2 rounded-xl text-indigo-300/60 hover:text-white hover:bg-white/5 transition-colors"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsQueueOpen(!isQueueOpen)}
            className={`p-2 rounded-xl transition-colors ${
              isQueueOpen
                ? "text-blue-300 bg-blue-500/15"
                : "text-indigo-300/60 hover:text-white hover:bg-white/5"
            }`}
            title="Queue"
          >
            <ListMusic className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 group ml-1">
            <button
              onClick={toggleMute}
              className="p-2 rounded-xl text-indigo-300/60 hover:text-white hover:bg-white/5 transition-colors"
            >
              <VolIcon className="w-4 h-4" />
            </button>
            <div
              className="w-24 h-1.5 rounded-full bg-white/10 relative cursor-pointer overflow-hidden"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setVolume((e.clientX - rect.left) / rect.width);
              }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(isMuted ? 0 : volume) * 100}%`,
                  background:
                    "linear-gradient(90deg, #3b82f6, #6366f1)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
