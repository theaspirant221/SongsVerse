"use client";

import { X, Play, Pause } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/data/songs";

export default function QueuePanel() {
  const { queue, currentIndex, isQueueOpen, setIsQueueOpen, currentSong, isPlaying, playSong } =
    usePlayer();

  if (!isQueueOpen) return null;

  return (
    <div className="fixed right-2 top-2 bottom-24 md:bottom-[92px] w-[360px] glass-strong rounded-3xl z-40 flex flex-col shadow-2xl shadow-blue-900/30 animate-slide-in overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
        <div>
          <h2 className="text-white font-bold text-lg font-[family-name:var(--font-display)]">
            Up next
          </h2>
          <p className="text-xs text-indigo-300/60">{queue.length} tracks in queue</p>
        </div>
        <button
          onClick={() => setIsQueueOpen(false)}
          className="p-2 rounded-full hover:bg-white/10 text-indigo-300/70 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll p-3">
        {currentSong && (
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300/60 px-2 py-2">
              Now playing
            </p>
            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-gradient-to-r from-blue-500/15 via-indigo-500/10 to-purple-700/10 border border-blue-400/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentSong.cover}
                alt=""
                className="w-12 h-12 rounded-xl object-cover shadow-lg"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-semibold truncate">{currentSong.title}</p>
                <p className="text-xs text-indigo-300/70 truncate">{currentSong.artist}</p>
              </div>
              <div className="flex items-end gap-0.5 h-4">
                <span className="w-0.5 bg-blue-400 rounded-full animate-eq1" style={{ height: "60%" }} />
                <span className="w-0.5 bg-indigo-400 rounded-full animate-eq2" style={{ height: "100%" }} />
                <span className="w-0.5 bg-purple-700 rounded-full animate-eq3" style={{ height: "40%" }} />
              </div>
            </div>
          </div>
        )}

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300/60 px-2 py-2">
            Coming up
          </p>
          {queue.length === 0 ? (
            <div className="text-center py-10 text-indigo-300/60 text-sm">
              <p>Your queue is empty</p>
              <p className="text-xs mt-1">Add songs to see them here</p>
            </div>
          ) : (
            <div className="space-y-1">
              {queue.map((song, idx) => {
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={`${song.id}-${idx}`}
                    onClick={() => playSong(song, queue)}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors text-left group ${
                      isCurrent ? "bg-white/5" : ""
                    }`}
                  >
                    <div className="relative w-10 h-10 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={song.cover}
                        alt=""
                        className={`w-10 h-10 rounded-lg object-cover ${
                          isCurrent ? "opacity-70" : ""
                        } group-hover:opacity-70 transition-opacity`}
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        {isCurrent && isPlaying ? (
                          <Pause className="w-4 h-4 text-white fill-white" />
                        ) : (
                          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          isCurrent ? "text-gradient-indian font-semibold" : "text-white"
                        }`}
                      >
                        {song.title}
                      </p>
                      <p className="text-xs text-indigo-300/60 truncate">{song.artist}</p>
                    </div>
                    <span className="text-xs text-indigo-300/50 tabular-nums">
                      {formatTime(song.duration)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
