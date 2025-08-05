import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [song, setSong] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    fetchSong();
    fetchComments();
  }, [id]);

  async function fetchSong() {
    const { data } = await supabase
      .from("song_suggestions")
      .select("*")
      .eq("id", id)
      .single();

    setSong(data);
  }

  async function fetchComments() {
    const { data } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", id)
      .order("created_at", { ascending: false });

    setComments(data);
  }

  async function addComment(e) {
    e.preventDefault();

    if (!newComment.trim()) return;

    await supabase.from("comments").insert([
      {
        post_id: id,
        text: newComment,
      },
    ]);

    setNewComment("");
    fetchComments();
  }

  async function upvoteSong() {
    await supabase
      .from("song_suggestions")
      .update({ upvotes: song.upvotes + 1 })
      .eq("id", id);

    fetchSong();
  }

  async function deleteSong() {
    const confirmed = window.confirm(
      "Delete this suggestion and all its comments?"
    );
    if (!confirmed) return;

    await supabase.from("comments").delete().eq("post_id", id);
    await supabase.from("song_suggestions").delete().eq("id", id);
    navigate("/");
  }

  if (!song) return <p className="p-4">Loading...</p>;

  return (
    <div className="container mx-auto py-10">
      <div className="bg-zinc-900 p-6 w-[700px] h-auto border rounded-md mx-auto ">
        <div className="flex">
          {song.album_cover && (
            <img
              src={song.album_cover}
              alt={song.title}
              className="w-[300px] h-[300px] object-cover rounded"
            />
          )}
          <div className="flex-col p-6">
            <h1 className="text-6xl font-bold">{song.title}</h1>
            <p className="text-gray-600 text-lg mb-2">by {song.artist}</p>

            <div className="flex flex-row gap-2">
              <button
                onClick={upvoteSong}
                className="btn-primary px-3! bg-transparent! border-[0.5px] border-pink-600 hover:bg-pink-600!"
              >
                ♥️ {song.upvotes || 0}
              </button>

              <button
                onClick={deleteSong}
                className="btn-primary px-3! bg-transparent! border-[0.5px] border-gray-600 hover:bg-red-600!"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>

        <hr className="mb-4" />

        <div>
          <h2 className="text-lg font-semibold">💬 Comments</h2>

          <form onSubmit={addComment} className="flex gap-2 items-start">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full input-field border p-2 rounded"
              rows="2"
              placeholder="Write a comment..."
            />
            <button type="submit" className="btn-primary">
              Post
            </button>
          </form>

          <ul className="space-y-2 mt-4">
            {comments.map((c) => (
              <li
                key={c.id}
                className="bg-gray-50 border p-3 rounded text-sm text-black"
              >
                {c.text}
                <div className="text-xs text-gray-500 mt-1">
                  {new Date(c.created_at).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
