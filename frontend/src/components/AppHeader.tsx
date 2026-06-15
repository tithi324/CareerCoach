import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const ACCENT = "#5E0ED7";

export default function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/roadmaps" className="flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ border: `2px solid ${ACCENT}` }}
          >
            <span
              className="block h-[10px] w-[10px] rounded-full"
              style={{ backgroundColor: ACCENT }}
            />
          </span>
          <span className="text-sm font-semibold uppercase tracking-widest text-white">
            CareerCoach
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {user && (
            <span className="hidden text-sm text-white/60 sm:inline">
              Hi, <span className="text-white">{user.name}</span>
            </span>
          )}
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
