"use client";

import { useParams } from "next/navigation";
import { ALBUMS, ARTISTS, getSongsByIds, formatTime } from "@/data/songs";
import HeroHeader from "@/components/HeroHeader";
import SongRow from "@/components/SongRow";
import { notFound } from "next/navigation";

export default function AlbumPage() {
  const { id } = useParams<{ id: string }>();
  const album = ALBUMS.find((a) => a.id === id);
  if (!album) notFound();

  const songs = getSongsByIds(album.songIds);
  const totalDuration = songs.reduce((sum, s) => sum + s.duration, 0);
  const artist = ARTISTS.find((a) => a.name === album.artist);

  return (
    <div>
      <HeroHeader
        type="Album"
        title={album.title}
        subtitle={`By ${album.composer}`}
        cover={album.cover}
        owner={album.artist}
        totalSongs={songs.length}
        totalDuration={totalDuration}
        gradient="from-blue-800/40 via-purple-700/20 to-transparent"
        songIds={album.songIds}
        allSongs={songs}
      />

      <div className="px-6 pb-10 min-h-96">
        <div className="flex items-center gap-4 px-3 py-2 border-b border-white/10 text-indigo-300/60 text-xs font-medium uppercase tracking-wider">
          <div className="w-7 text-center">#</div>
          <div className="flex-1">Title</div>
          <div className="hidden md:block w-1/3">
            {artist ? (
              <span className="hover:underline cursor-pointer">{album.composer}</span>
            ) : (
              album.composer
            )}
          </div>
          <div className="w-8" />
        </div>

        <div className="mt-2">
          {songs.map((s, idx) => (
            <SongRow key={s.id} song={s} index={idx} queue={songs} showAlbum={false} />
          ))}
        </div>

        <p className="text-xs text-indigo-300/50 mt-6">
          {album.year} • Composer: {album.composer}
        </p>
        <p className="text-xs text-indigo-300/40 mt-1">
          Total runtime • {formatTime(totalDuration)}
        </p>
      </div>
    </div>
  );
}
