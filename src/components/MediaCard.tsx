"use client";

import { Play } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { getSongsByIds, type Song } from "@/data/songs";
import Link from "next/link";

interface MediaCardProps {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  href: string;
  songIds?: string[];
  songs?: Song[];
  roundCover?: boolean;
  variant?: "default" | "feature";
  onClick?: () => void;
}

export default function MediaCard({
  title,
  subtitle,
  cover,
  href,
  songIds,
  songs,
  roundCover = false,
  variant = "default",
  onClick,
}: MediaCardProps) {
  const { playSongs } = usePlayer();

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const trackList = songs || (songIds ? getSongsByIds(songIds) : []);
    if (trackList.length > 0) {
      playSongs(trackList, 0);
    }
  };

  if (variant === "feature") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="group relative overflow-hidden rounded-2xl p-6 h-40 flex flex-col justify-end transition-all hover:-translate-y-1"
        style={{
          background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(99, 102, 241, 0.15), rgba(124, 58, 237, 0.15))",
          border: "1px solid rgba(165, 180, 252, 0.1)",
        }}
      >
        <h3 className="text-white font-bold text-xl font-[family-name:var(--font-display)] leading-tight relative z-10">
          {title}
        </h3>
        <p className="text-xs text-indigo-200/70 mt-1 line-clamp-2 relative z-10">{subtitle}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt=""
          className="absolute -right-6 -bottom-6 w-28 h-28 rounded-2xl rotate-12 object-cover shadow-2xl opacity-80 group-hover:rotate-6 transition-transform"
        />
        <button
          onClick={handlePlay}
          className="absolute bottom-4 right-4 w-11 h-11 rounded-full btn-gradient text-white flex items-center justify-center shadow-xl translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all hover:scale-105"
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </button>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className="group glass rounded-2xl p-4 transition-all duration-300 cursor-pointer relative hover:bg-white/[0.07] hover:border-blue-400/20"
    >
      <div className="relative mb-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt={title}
          className={`w-full aspect-square object-cover shadow-lg ${
            roundCover ? "rounded-full" : "rounded-xl"
          }`}
        />
        <button
          onClick={handlePlay}
          className="absolute bottom-2 right-2 w-11 h-11 rounded-full btn-gradient text-white flex items-center justify-center shadow-xl translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </button>
      </div>
      <h3 className="text-white font-bold text-sm truncate font-[family-name:var(--font-display)]">
        {title}
      </h3>
      <p className="text-xs text-indigo-300/60 line-clamp-2 mt-1">{subtitle}</p>
    </Link>
  );
}
