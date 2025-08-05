// pages/CreateSong.jsx
import { useState } from "react";
import { supabase } from "../supabase/client";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchAlbumCover(artist, title) {
    const query = `${artist} ${title}`.replace(/ /g, "+");
    const url = `https://itunes.apple.com/search?term=${query}&media=music&limit=1`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.results.length > 0) {
        // Return a larger image (600x600 is available)
        return data.results[0].artworkUrl100.replace("100x100", "600x600");
      } else {
        return null;
      }
    } catch (err) {
      console.error("Failed to fetch album cover:", err);
      return null;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const albumCover = await fetchAlbumCover(artist, title);

    await supabase.from("song_suggestions").insert([
      {
        title,
        artist,
        album_cover: albumCover,
        upvotes: 0,
      },
    ]);

    setLoading(false);
    navigate("/");
  }

  return (
    <div className="container mx-auto py-10">
      <div className="bg-zinc-900 p-6 w-[700px] h-auto border rounded-md mx-auto">
        <h1 className="text-2xl font-bold mb-4"> Suggest a Song</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-white block font-medium">Song Title *</label>
            <input
              type="text"
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-white block font-medium">Artist *</label>
            <input
              type="text"
              className="input-field"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Submitting..." : "Submit Song"}
          </button>
        </form>
      </div>
    </div>
  );
}
