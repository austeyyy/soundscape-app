import React from "react";
import { Link } from "react-router-dom";

const Card = ({ song, upvoteSong }) => {
  return (
    <Link
      to={`/songs/${song.id}`}
      key={song.id}
      className="w-[275px] h-auto border border-zinc-600 bg-zinc-900 p-8 rounded-md shadow-sm flex flex-col gap-2"
    >
      {song.album_cover && (
        <img
          src={song.album_cover}
          alt={song.title}
          className="w-[200px] h-[200px] object-cover rounded mb-2"
        />
      )}

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">{song.title}</h2>
          <p className="text-sm text-gray-600">by {song.artist}</p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            upvoteSong(song.id, song.upvotes);
          }}
          className="btn-primary px-3! bg-transparent! border-[0.5px] border-pink-600 hover:bg-pink-600!"
        >
          ♥️ {song.upvotes || 0}
        </button>
      </div>
    </Link>
  );
};

export default Card;
