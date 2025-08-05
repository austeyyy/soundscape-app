import { useNavigate, useLocation } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();

  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="bg-zinc-900 px-10 py-3 flex justify-between items-center shadow">
      <h1 className="text-2xl text-orange-600! font-semibold">SoundScape</h1>

      <button
        onClick={() => navigate("/")}
        disabled={isHome}
        className="btn-primary text-sm bg-zinc-700! hover:bg-zinc-600! disabled:cursor-not-allowed! disabled:bg-zinc-800! disabled:text-gray-400!"
      >
        ← Back
      </button>
    </div>
  );
}
