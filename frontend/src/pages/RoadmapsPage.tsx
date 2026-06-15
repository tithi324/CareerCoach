import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, ChevronRight, Plus } from "lucide-react";
import AppHeader from "../components/AppHeader";
import { api, type RoadmapSummary } from "../lib/api";

const ACCENT = "#5E0ED7";

export default function RoadmapsPage() {
  const [roadmaps, setRoadmaps] = useState<RoadmapSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .listRoadmaps()
      .then(setRoadmaps)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <AppHeader />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Your Learning Library</h1>
            <p className="mt-2 text-white/60">
              Access your personalized roadmaps and continue your journey.
            </p>
          </div>
          <Link
            to="/roadmaps/new"
            className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: ACCENT }}
          >
            <Plus className="h-4 w-4" /> New Roadmap
          </Link>
        </div>

        {loading ? (
          <div className="animate-pulse text-white/50">Loading library…</div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-red-300">
            Couldn’t reach the backend: {error}
            <p className="mt-1 text-sm text-red-300/70">
              Make sure the FastAPI server is running on port 8000.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roadmaps.map((rm) => (
              <Link
                key={rm.id}
                to={`/roadmaps/${rm.id}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all hover:border-white/25 hover:bg-white/[0.06]"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div
                    className="rounded-lg border border-white/10 p-3"
                    style={{ backgroundColor: "rgba(94,14,215,0.12)" }}
                  >
                    <BookOpen className="h-5 w-5" style={{ color: ACCENT }} />
                  </div>
                  <span className="flex items-center rounded-md border border-white/10 bg-black/40 px-2 py-1 text-xs text-white/50">
                    <Clock className="mr-1 h-3 w-3" /> {rm.status ?? "active"}
                  </span>
                </div>
                <h3 className="mb-1 text-xl font-medium capitalize text-white/90 transition-colors group-hover:text-white">
                  {rm.title}
                </h3>
                <p className="mt-6 flex items-center text-sm text-white/50 transition-colors group-hover:text-white/80">
                  View Syllabus
                  <ChevronRight className="ml-1 h-4 w-4 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </p>
              </Link>
            ))}

            {roadmaps.length === 0 && (
              <div className="col-span-full mt-8 rounded-2xl border border-dashed border-white/15 py-20 text-center">
                <p className="mb-4 text-white/50">No roadmaps generated yet.</p>
                <Link to="/roadmaps/new" className="font-semibold" style={{ color: ACCENT }}>
                  Create your first one →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
