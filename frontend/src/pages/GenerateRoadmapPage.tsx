import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Sparkles } from "lucide-react";
import AppHeader from "../components/AppHeader";
import { api } from "../lib/api";

const ACCENT = "#5E0ED7";

export default function GenerateRoadmapPage() {
  const [goal, setGoal] = useState("");
  const [currentLevel, setCurrentLevel] = useState("");
  const [timeCommitment, setTimeCommitment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api.createRoadmap({
        goal,
        current_level: currentLevel,
        time_commitment: timeCommitment,
      });
      navigate(`/roadmaps/${data.roadmap_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate roadmap.");
    } finally {
      setLoading(false);
    }
  };

  const focusRing = {
    outlineColor: ACCENT,
  };

  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <AppHeader />
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl md:p-12"
          style={{ boxShadow: "0 0 60px rgba(94,14,215,0.15)" }}
        >
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ color: ACCENT, backgroundColor: "rgba(94,14,215,0.1)" }}
          >
            <Sparkles className="h-3 w-3" /> Powered by Groq
          </div>
          <h1 className="mb-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Design Your Future
          </h1>
          <p className="mb-8 text-sm text-white/70 md:text-base">
            Tell us where you want to go and our AI will build a personalized,
            step-by-step curriculum to get you there.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">
                What is your ultimate goal?
              </label>
              <input
                required
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Become a Senior Fullstack Developer"
                style={focusRing}
                className="w-full rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white placeholder:text-white/30 focus:outline focus:outline-2"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Current Skill Level
                </label>
                <select
                  required
                  value={currentLevel}
                  onChange={(e) => setCurrentLevel(e.target.value)}
                  style={focusRing}
                  className="w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white focus:outline focus:outline-2"
                >
                  <option value="" disabled>
                    Select your level
                  </option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Time Commitment
                </label>
                <select
                  required
                  value={timeCommitment}
                  onChange={(e) => setTimeCommitment(e.target.value)}
                  style={focusRing}
                  className="w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white focus:outline focus:outline-2"
                >
                  <option value="" disabled>
                    Select commitment
                  </option>
                  <option value="10 hours/week">10 hours/week</option>
                  <option value="20 hours/week">20 hours/week</option>
                  <option value="40+ hours/week (Full-time)">
                    40+ hours/week (Full-time)
                  </option>
                </select>
              </div>
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Generating your curriculum…
                </>
              ) : (
                "Generate Roadmap"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
