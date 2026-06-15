// Central API config. The FastAPI backend runs on :8000 by default.
// Override at build time with VITE_API_URL.
export const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined) ?? "http://127.0.0.1:8000";

export interface Resource {
  title: string;
  url?: string | null;
  type: string;
}

export interface Milestone {
  id?: number;
  roadmap_id?: number;
  title: string;
  description: string;
  resources: Resource[];
  order?: number;
  completed?: boolean;
}

export interface RoadmapSummary {
  id: number;
  title: string;
  status: string;
  created_at?: string;
}

export interface RoadmapDetail extends RoadmapSummary {
  milestones: Milestone[];
}

export interface CreateRoadmapInput {
  goal: string;
  current_level: string;
  time_commitment: string;
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      detail = body.detail ?? detail;
    } catch {
      /* ignore */
    }
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  listRoadmaps: () =>
    fetch(`${API_BASE}/roadmaps/`).then((r) => handle<RoadmapSummary[]>(r)),

  getRoadmap: (id: string | number) =>
    fetch(`${API_BASE}/roadmaps/${id}`).then((r) => handle<RoadmapDetail>(r)),

  createRoadmap: (input: CreateRoadmapInput) =>
    fetch(`${API_BASE}/roadmaps/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }).then((r) => handle<{ roadmap_id: number; title: string; milestones: Milestone[] }>(r)),
};
