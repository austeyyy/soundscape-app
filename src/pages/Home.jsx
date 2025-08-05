import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Link } from "react-router-dom";
import Card from "../components/Card";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("top");

  useEffect(() => {
    fetchSuggestions();
  }, [search, filter]);

  async function fetchSuggestions() {
    let query = supabase.from("song_suggestions").select("*");

    if (filter === "top") {
      query = query.order("upvotes", { ascending: false });
    } else {
      query = query.order("created_at", { ascending: false });
    }

    const { data } = await query;

    const filtered = search
      ? data.filter((s) => s.title.toLowerCase().includes(search.toLowerCase()))
      : data;

    setSongs(filtered);
  }

  async function upvoteSong(id, currentUpvotes) {
    const { error } = await supabase
      .from("song_suggestions")
      .update({ upvotes: currentUpvotes + 1 })
      .eq("id", id);

    fetchSuggestions(); // refresh
  }

  return (
    <div className="container mx-auto py-10 px-4">
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search songs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field md:w-64"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border rounded bg-white"
          >
            <option value="top">Top Voted</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        {/* Suggest button */}
        <Link to="/create">
          <div className="btn-primary">+ Suggest a Song</div>
        </Link>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap gap-6 mx-auto px-6">
        {songs.map((song) => (
          <Card key={song.id} song={song} upvoteSong={upvoteSong} />
        ))}
      </div>
    </div>
  );
}
