import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  LayoutList,
  BookOpen,
  MessagesSquare,
} from "lucide-react";
import AppHeader from "../components/AppHeader";
import { api, type RoadmapDetail } from "../lib/api";

const ACCENT = "#5E0ED7";

export default function RoadmapDetailPage() {
  const { id } = useParams();
  const [roadmap, setRoadmap] = useState<RoadmapDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Backend has no milestone-complete endpoint yet, so completion is tracked
  // locally for now (keyed by milestone index).
  const [done, setDone] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!id) return;
    api
      .getRoadmap(id)
      .then((data) => {
        setRoadmap(data);
        const initial: Record<number, boolean> = {};
        data.milestones.forEach((m, i) => (initial[i] = !!m.completed));
        setDone(initial);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <Frame>
        <div className="py-20 text-center text-white/50">Loading syllabus…</div>
      </Frame>
    );
  if (error || !roadmap)
    return (
      <Frame>
        <div className="py-20 text-center text-white/50">
          {error || "Roadmap not found."}
        </div>
      </Frame>
    );

  const completedCount = Object.values(done).filter(Boolean).length;
  const total = roadmap.milestones.length;
  const pct = total ? Math.round((completedCount / total) * 100) : 0;

  return (
    <Frame>
      <Link
        to="/roadmaps"
        className="mb-8 inline-flex items-center text-white/60 transition-colors hover:text-white"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Library
      </Link>

      {/* Header */}
      <div className="relative mb-12 border-b border-white/10 pb-8">
        <div
          className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full blur-[100px]"
          style={{ backgroundColor: "rgba(94,14,215,0.18)" }}
        />
        <div className="relative z-10 mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
          <LayoutList className="h-3 w-3" style={{ color: ACCENT }} />
          <span>Curriculum</span>
        </div>
        <h1 className="relative z-10 mb-4 text-4xl font-semibold capitalize tracking-tight md:text-5xl">
          {roadmap.title}
        </h1>
        <p className="relative z-10 max-w-2xl text-white/60">
          Your AI-generated journey into mastery. Follow the milestones below to
          achieve your goal.
        </p>

        {/* Progress */}
        <div className="relative z-10 mt-6 max-w-md">
          <div className="mb-2 flex justify-between text-xs uppercase tracking-widest text-white/50">
            <span>Progress</span>
            <span>
              {completedCount}/{total} · {pct}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, backgroundColor: ACCENT }}
            />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {roadmap.milestones.map((milestone, idx) => {
          const isDone = !!done[idx];
          return (
            <div
              key={milestone.id ?? idx}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-white/20 hover:bg-white/[0.05] md:p-8"
            >
              <div className="flex items-start gap-4">
                <div
                  className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2"
                  style={{ borderColor: isDone ? ACCENT : "rgba(255,255,255,0.2)" }}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4" style={{ color: ACCENT }} />
                  ) : (
                    <Circle className="h-2 w-2 fill-current text-white/40" />
                  )}
                </div>
                <div className="flex-1">
                  <div
                    className="mb-2 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: ACCENT }}
                  >
                    Step {idx + 1}
                  </div>
                  <h3 className="mb-3 text-xl font-medium tracking-tight text-white">
                    {milestone.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-white/60">
                    {milestone.description}
                  </p>

                  {milestone.resources && milestone.resources.length > 0 && (
                    <div className="space-y-3 border-t border-white/10 pt-6">
                      <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
                        Suggested Resources
                      </div>
                      {milestone.resources.map((res, rId) => {
                        const inner = (
                          <>
                            <BookOpen className="mr-3 h-4 w-4 text-white/30" />
                            <span className="line-clamp-1 flex-1 text-white/80">
                              {res.title}
                            </span>
                            <span className="ml-2 flex h-5 flex-shrink-0 items-center rounded border border-white/10 bg-black/40 px-2 text-[10px] uppercase text-white/50">
                              {res.type || "Link"}
                            </span>
                          </>
                        );
                        return res.url ? (
                          <a
                            key={rId}
                            href={res.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center rounded-lg border border-white/10 bg-black/30 p-3 text-sm transition-colors hover:border-white/25"
                          >
                            {inner}
                          </a>
                        ) : (
                          <div
                            key={rId}
                            className="flex items-center rounded-lg border border-white/10 bg-black/30 p-3 text-sm"
                          >
                            {inner}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setDone((d) => ({ ...d, [idx]: !d[idx] }))}
                      className="rounded-xl px-5 py-2.5 text-sm font-semibold transition-all"
                      style={
                        isDone
                          ? {
                              backgroundColor: "transparent",
                              border: `1px solid ${ACCENT}`,
                              color: ACCENT,
                            }
                          : { backgroundColor: ACCENT, color: "#fff" }
                      }
                    >
                      {isDone ? "Completed ✓" : "Mark as Complete"}
                    </button>
                    <button
                      title="AI mock interviews are part of the roadmap but the backend endpoint isn’t live yet."
                      disabled
                      className="flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-white/40"
                    >
                      <MessagesSquare className="h-4 w-4" /> Mock Interview · Soon
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <AppHeader />
      <div className="mx-auto max-w-4xl px-4 py-12">{children}</div>
    </div>
  );
}
