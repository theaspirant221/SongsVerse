"use client";

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import type { Song } from "@/data/songs";

type RepeatMode = "off" | "all" | "one";

interface PlayerContextType {
  // Queue & current
  queue: Song[];
  currentIndex: number;
  currentSong: Song | null;
  // Playback state
  isPlaying: boolean;
  isShuffled: boolean;
  repeatMode: RepeatMode;
  volume: number;
  isMuted: boolean;
  progress: number; // 0..1
  currentTime: number;
  duration: number;
  // Liked
  likedIds: Set<string>;
  // View queue
  isQueueOpen: boolean;
  // Actions
  playSong: (song: Song, queue?: Song[]) => void;
  playSongs: (songs: Song[], startIndex?: number) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (ratio: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleLike: (id: string) => void;
  setIsQueueOpen: (open: boolean) => void;
  addToQueue: (song: Song) => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (typeof window !== "undefined" && !audioRef.current) {
    audioRef.current = new Audio();
    audioRef.current.preload = "metadata";
  }

  const [queue, setQueue] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>("off");
  const [volume, setVolumeState] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set(["s1", "s7", "s15"]));
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const shuffleOrderRef = useRef<number[]>([]);
  const shufflePosRef = useRef(0);

  const currentSong = currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;
  const progress = duration > 0 ? currentTime / duration : 0;

  // Initialize audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onDur = () => setDuration(audio.duration || 0);
    const onEnd = () => handleEnd();
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onDur);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    audio.volume = volume;

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onDur);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Load current song when it changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    if (audio.src !== currentSong.url) {
      audio.src = currentSong.url;
      audio.load();
      setCurrentTime(0);
      setDuration(currentSong.duration);
    }
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSong?.id]);

  const buildShuffleOrder = useCallback(
    (length: number, firstIdx: number) => {
      const arr = Array.from({ length }, (_, i) => i).filter((i) => i !== firstIdx);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      shuffleOrderRef.current = [firstIdx, ...arr];
      shufflePosRef.current = 0;
    },
    []
  );

  const getNextIndex = useCallback(
    (current: number, q: Song[]): number => {
      if (isShuffled) {
        const pos = shuffleOrderRef.current.indexOf(current);
        if (pos >= 0 && pos < shuffleOrderRef.current.length - 1) {
          return shuffleOrderRef.current[pos + 1];
        }
        return repeatMode === "all" ? shuffleOrderRef.current[0] : -1;
      }
      if (current < q.length - 1) return current + 1;
      if (repeatMode === "all") return 0;
      return -1;
    },
    [isShuffled, repeatMode]
  );

  const getPrevIndex = useCallback(
    (current: number, q: Song[]): number => {
      if (audioRef.current && audioRef.current.currentTime > 3) {
        audioRef.current.currentTime = 0;
        return current;
      }
      if (isShuffled) {
        const pos = shuffleOrderRef.current.indexOf(current);
        if (pos > 0) return shuffleOrderRef.current[pos - 1];
        return repeatMode === "all" ? shuffleOrderRef.current[shuffleOrderRef.current.length - 1] : 0;
      }
      if (current > 0) return current - 1;
      if (repeatMode === "all") return q.length - 1;
      return 0;
    },
    [isShuffled, repeatMode]
  );

  const handleEnd = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (repeatMode === "one") {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return;
    }
    const nextIdx = getNextIndex(currentIndex, queue);
    if (nextIdx >= 0) {
      setCurrentIndex(nextIdx);
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [repeatMode, getNextIndex, currentIndex, queue]);

  const playSong = useCallback(
    (song: Song, newQueue?: Song[]) => {
      let q: Song[];
      let idx: number;
      if (newQueue) {
        q = newQueue;
        idx = newQueue.findIndex((s) => s.id === song.id);
      } else {
        const existingIdx = queue.findIndex((s) => s.id === song.id);
        if (existingIdx >= 0) {
          q = queue;
          idx = existingIdx;
        } else {
          q = [...queue, song];
          idx = q.length - 1;
        }
      }
      setQueue(q);
      setCurrentIndex(idx >= 0 ? idx : 0);
      setIsPlaying(true);
      if (isShuffled) {
        buildShuffleOrder(q.length, idx >= 0 ? idx : 0);
      }
    },
    [queue, isShuffled, buildShuffleOrder]
  );

  const playSongs = useCallback(
    (songs: Song[], startIndex = 0) => {
      setQueue(songs);
      setCurrentIndex(startIndex);
      setIsPlaying(true);
      if (isShuffled) {
        buildShuffleOrder(songs.length, startIndex);
      }
    },
    [isShuffled, buildShuffleOrder]
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [currentSong]);

  const next = useCallback(() => {
    if (queue.length === 0) return;
    const nextIdx = getNextIndex(currentIndex, queue);
    if (nextIdx >= 0) {
      setCurrentIndex(nextIdx);
      setIsPlaying(true);
    }
  }, [currentIndex, queue, getNextIndex]);

  const prev = useCallback(() => {
    if (queue.length === 0) return;
    const prevIdx = getPrevIndex(currentIndex, queue);
    setCurrentIndex(prevIdx);
    setIsPlaying(true);
  }, [currentIndex, queue, getPrevIndex]);

  const seek = useCallback((ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = Math.max(0, Math.min(1, ratio)) * audio.duration;
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(Math.max(0, Math.min(1, v)));
    setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => setIsMuted((m) => !m), []);

  const toggleShuffle = useCallback(() => {
    setIsShuffled((prev) => {
      const next = !prev;
      if (next && queue.length > 0) {
        buildShuffleOrder(queue.length, currentIndex);
      }
      return next;
    });
  }, [queue.length, currentIndex, buildShuffleOrder]);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((m) => (m === "off" ? "all" : m === "all" ? "one" : "off"));
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLikedIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);

  const addToQueue = useCallback((song: Song) => {
    setQueue((q) => [...q, song]);
  }, []);

  const value: PlayerContextType = {
    queue,
    currentIndex,
    currentSong,
    isPlaying,
    isShuffled,
    repeatMode,
    volume,
    isMuted,
    progress,
    currentTime,
    duration,
    likedIds,
    isQueueOpen,
    playSong,
    playSongs,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    toggleLike,
    setIsQueueOpen,
    addToQueue,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
