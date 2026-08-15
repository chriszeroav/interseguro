import { post } from "@/services/http";
import type { Matrix, StatsResult } from "@/types/api";

const NODE_API = import.meta.env.VITE_NODE_API_URL ?? "http://localhost:3000";

export const fetchStats = (q: Matrix, r: Matrix): Promise<StatsResult> =>
  post<StatsResult>(`${NODE_API}/stats/analyze`, { q, r });
